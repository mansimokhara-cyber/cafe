/**
 * ============================================
 * BLOOM CAFÉ - Health Recommendation Engine
 * Personalized meal suggestions based on user profile
 * ============================================
 */

const HealthEngine = (() => {

    /**
     * Calculate daily caloric needs using Mifflin-St Jeor formula (simplified)
     * @param {number} age
     * @param {number} weight - in kg
     * @param {string} goal - 'weight-loss' | 'muscle-gain' | 'healthy-eating'
     * @returns {object} - { calories, protein, carbs, fat }
     */
    function calculateNeeds(age, weight, goal) {
        // Base Metabolic Rate (simplified, assuming moderate activity)
        const bmr = (10 * weight) + 625 - (5 * age);
        const tdee = bmr * 1.55; // Moderate activity multiplier

        let targetCalories, proteinRatio, carbRatio, fatRatio;

        switch (goal) {
            case 'weight-loss':
                targetCalories = tdee * 0.8; // 20% deficit
                proteinRatio = 0.35;
                carbRatio = 0.35;
                fatRatio = 0.30;
                break;
            case 'muscle-gain':
                targetCalories = tdee * 1.15; // 15% surplus
                proteinRatio = 0.35;
                carbRatio = 0.40;
                fatRatio = 0.25;
                break;
            case 'healthy-eating':
            default:
                targetCalories = tdee;
                proteinRatio = 0.25;
                carbRatio = 0.45;
                fatRatio = 0.30;
                break;
        }

        return {
            calories: Math.round(targetCalories),
            protein: Math.round((targetCalories * proteinRatio) / 4), // 4 cal per gram protein
            carbs: Math.round((targetCalories * carbRatio) / 4),     // 4 cal per gram carb
            fat: Math.round((targetCalories * fatRatio) / 9),         // 9 cal per gram fat
            perMeal: Math.round(targetCalories / 3)                   // ~3 meals per day
        };
    }

    /**
     * Get recommended menu items based on user profile
     * @param {object} params
     * @param {number} params.age
     * @param {number} params.weight
     * @param {string} params.goal
     * @param {string} params.diet
     * @returns {object} - { needs, recommendations }
     */
    function getRecommendations({ age, weight, goal, diet }) {
        const needs = calculateNeeds(age, weight, goal);

        // Filter and score menu items
        let scored = MENU_DATA.map(item => {
            let score = 0;

            // 1. Dietary preference matching
            if (diet === 'veg' && (item.tags.includes('veg') || item.tags.includes('vegan'))) {
                score += 30;
            } else if (diet === 'vegan' && item.tags.includes('vegan')) {
                score += 30;
            } else if (diet === 'high-protein' && item.tags.includes('high-protein')) {
                score += 30;
            } else if (diet === 'low-carb' && item.tags.includes('low-carb')) {
                score += 30;
            }

            // For veg/vegan diets, exclude non-matching items with meat
            if (diet === 'vegan' && !item.tags.includes('vegan') && !item.tags.includes('veg')) {
                // Penalize but don't fully exclude (some items might still work)
                score -= 20;
            }

            // 2. Calorie appropriateness (how close to per-meal target)
            const calDiff = Math.abs(item.calories - needs.perMeal);
            if (calDiff < 100) score += 25;
            else if (calDiff < 200) score += 15;
            else if (calDiff < 300) score += 5;

            // 3. Goal-specific scoring
            if (goal === 'weight-loss') {
                if (item.calories < 400) score += 15;
                if (item.isHealthy) score += 10;
                if (item.fat < 15) score += 5;
            } else if (goal === 'muscle-gain') {
                if (item.protein > 20) score += 20;
                if (item.protein > 30) score += 10;
                if (item.calories > 350) score += 5;
            } else {
                // Healthy eating
                if (item.isHealthy) score += 20;
                if (item.tags.includes('healthy')) score += 10;
            }

            // 4. Healthy bonus
            if (item.isHealthy) score += 5;

            return { ...item, score };
        });

        // Sort by score descending
        scored.sort((a, b) => b.score - a.score);

        // Filter out very low scores
        const recommendations = scored.filter(item => item.score > 0).slice(0, 6);

        return { needs, recommendations };
    }

    /**
     * Initialize health form handlers
     */
    function init() {
        const form = document.getElementById('healthFormInputs');
        const results = document.getElementById('healthResults');
        const resetBtn = document.getElementById('resetHealth');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const age = parseInt(document.getElementById('userAge').value);
            const weight = parseInt(document.getElementById('userWeight').value);
            const goal = form.querySelector('input[name="goal"]:checked')?.value;
            const diet = form.querySelector('input[name="diet"]:checked')?.value;

            if (!age || !weight || !goal || !diet) {
                showToast('Please fill in all fields', 'error');
                return;
            }

            const { needs, recommendations } = getRecommendations({ age, weight, goal, diet });

            renderResults(needs, recommendations);
            results.style.display = 'block';

            // Scroll to results
            results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        resetBtn.addEventListener('click', () => {
            results.style.display = 'none';
            form.reset();
            document.getElementById('healthForm').scrollIntoView({ behavior: 'smooth' });
        });
    }

    /**
     * Render health recommendation results
     */
    function renderResults(needs, recommendations) {
        const summaryEl = document.getElementById('calorieSummary');
        const itemsEl = document.getElementById('recommendedItems');

        // Render calorie summary
        summaryEl.innerHTML = `
            <div class="summary-grid">
                <div class="summary-item">
                    <div class="summary-value">${needs.calories}</div>
                    <div class="summary-label">Daily Calories</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${needs.protein}g</div>
                    <div class="summary-label">Protein</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${needs.carbs}g</div>
                    <div class="summary-label">Carbs</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${needs.fat}g</div>
                    <div class="summary-label">Fat</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">~${needs.perMeal}</div>
                    <div class="summary-label">Cal / Meal</div>
                </div>
            </div>
        `;

        // Render recommended items
        if (recommendations.length === 0) {
            itemsEl.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--color-text-muted);">
                    <p>No specific recommendations found. Try adjusting your preferences!</p>
                </div>
            `;
        } else {
            itemsEl.innerHTML = recommendations.map(item => createMenuCardHTML(item)).join('');
        }

        // Re-render icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Animate cards in
        setTimeout(() => {
            itemsEl.querySelectorAll('.menu-card').forEach((card, i) => {
                setTimeout(() => card.classList.add('visible'), i * 100);
            });
        }, 100);
    }

    return { init, getRecommendations };
})();
