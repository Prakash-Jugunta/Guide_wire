const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src', 'data', 'mockRiders.ts');
let content = fs.readFileSync(filePath, 'utf8');

// The new pricing mapping
const newPricing = {
    food_delivery: { basic: 35, standard: 50, premium: 65 },
    quick_commerce: { basic: 25, standard: 35, premium: 45 },
    ecommerce_lastmile: { basic: 30, standard: 42, premium: 55 }
};

// Replace PREMIUM_PRICING object
content = content.replace(
    /export const PREMIUM_PRICING: Record<PersonaType, \{ basic: number; standard: number; premium: number \}> = \{[\s\S]*?\}/,
    `export const PREMIUM_PRICING: Record<PersonaType, { basic: number; standard: number; premium: number }> = {
    food_delivery: { basic: 35, standard: 50, premium: 65 },
    quick_commerce: { basic: 25, standard: 35, premium: 45 },
    ecommerce_lastmile: { basic: 30, standard: 42, premium: 55 },
}`
);

const lines = content.split('\n');
let currentPersona = null;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Detect persona from the line
    if (line.includes("persona: 'food_delivery'")) currentPersona = 'food_delivery';
    if (line.includes("persona: 'quick_commerce'")) currentPersona = 'quick_commerce';
    if (line.includes("persona: 'ecommerce_lastmile'")) currentPersona = 'ecommerce_lastmile';
    
    if (line.includes('weeklyPremium:')) {
        // Also find coverageTier from the previous lines (it's often on the same line as persona)
        // Actually, looking at mockRiders.ts:
        // persona: 'food_delivery', coverageTier: 'standard', policyId: ...
        // policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: ...
        
        let tier = 'basic';
        if (lines[i-1].includes("coverageTier: 'standard'")) tier = 'standard';
        else if (lines[i-1].includes("coverageTier: 'premium'")) tier = 'premium';
        else if (lines[i-1].includes("coverageTier: 'basic'")) tier = 'basic';
        
        // if not found on previous line, check current line? Usually it's on the line above in the current mockRiders format
        
        if (currentPersona) {
            const newPremium = newPricing[currentPersona][tier];
            if (newPremium) {
                // replace weeklyPremium: \d+
                lines[i] = lines[i].replace(/weeklyPremium: \d+/, `weeklyPremium: ${newPremium}`);
            }
        }
    }
}

fs.writeFileSync(filePath, lines.join('\n'));
console.log('Successfully updated mockRiders.ts pricing!');
