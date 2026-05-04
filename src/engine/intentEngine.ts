import type { Intent, DynamicComponentType } from '../store/useCWOSStore';

// ── Intent Pattern Map ─────────────────────────────────────────────────────

interface IntentPattern {
  intent: Intent;
  patterns: RegExp[];
  component?: DynamicComponentType;
  response: (query: string) => string;
  suggestions: string[];
}

const intentPatterns: IntentPattern[] = [
  {
    intent: 'pricing',
    patterns: [/pric/i, /cost/i, /how much/i, /plan/i, /tier/i, /subscription/i, /payment/i, /fee/i, /billing/i],
    component: 'pricing-table',
    response: () =>
      "Here's our **pricing breakdown** — we've got a plan for every stage of growth. All plans include a **14-day free trial** with no credit card required.\n\nSee the table below 👇",
    suggestions: ['Compare plans', 'Book a demo', 'Sign up free', 'Talk to sales'],
  },
  {
    intent: 'features',
    patterns: [/feature/i, /what can/i, /what do you/i, /capabilit/i, /function/i, /include/i, /offer/i, /product/i, /how does/i],
    component: 'feature-grid',
    response: () =>
      "CWOS is packed with **next-generation features** that transform how users interact with your website. Here's what's included:",
    suggestions: ['See pricing', 'Book a demo', 'Compare plans'],
  },
  {
    intent: 'demo',
    patterns: [/demo/i, /book/i, /schedule/i, /meeting/i, /call/i, /walkthrough/i, /show me/i, /tour/i],
    component: 'demo-form',
    response: () =>
      "Awesome! Let's **book your personalized demo**. Our team will walk you through everything in 30 minutes. Pick a time that works for you 👇",
    suggestions: ['Sign up instead', 'See pricing first', 'Ask a question'],
  },
  {
    intent: 'signup',
    patterns: [/sign.?up/i, /register/i, /create account/i, /get started/i, /join/i, /start free/i, /trial/i, /account/i],
    component: 'signup-form',
    response: () =>
      "Let's get you set up! Creating your CWOS account takes **less than 60 seconds**. No credit card required for the free trial 🚀",
    suggestions: ['See pricing first', 'Book a demo', 'Learn more about features'],
  },
  {
    intent: 'contact',
    patterns: [/contact/i, /support/i, /help me/i, /talk to/i, /reach/i, /email/i, /message/i, /chat with/i, /human/i, /agent/i],
    component: 'contact-form',
    response: () =>
      "Happy to connect you with our team! Fill out the form below and we'll get back to you within **2 hours** during business hours.",
    suggestions: ['See FAQs first', 'Book a demo', 'Check pricing'],
  },
  {
    intent: 'compare',
    patterns: [/compar/i, /vs\b/i, /versus/i, /difference/i, /which plan/i, /better/i, /pro vs/i, /free vs/i],
    component: 'comparison-table',
    response: () =>
      "Great question! Here's a **side-by-side comparison** of all CWOS plans so you can pick the perfect fit:",
    suggestions: ['See full pricing', 'Book a demo', 'Sign up free'],
  },
  {
    intent: 'analytics',
    patterns: [/analytic/i, /dashboard/i, /stat/i, /metric/i, /report/i, /insight/i, /data/i, /track/i],
    component: 'analytics-widget',
    response: () =>
      "Here's a **live analytics snapshot** of your CWOS platform. Track conversations, conversions, and user intents in real-time:",
    suggestions: ['View full dashboard', 'Export data', 'Set up alerts'],
  },
  {
    intent: 'help',
    patterns: [/help/i, /faq/i, /question/i, /how to/i, /what is/i, /explain/i, /understand/i, /confus/i, /stuck/i, /problem/i],
    component: 'help-faq',
    response: () =>
      "I've got you covered! Here are the **most commonly asked questions** about CWOS. Can't find what you're looking for? I can connect you with our team.",
    suggestions: ['Contact support', 'Book a demo', 'See pricing'],
  },
  {
    intent: 'settings',
    patterns: [/setting/i, /config/i, /customiz/i, /preference/i, /theme/i, /integrat/i, /api key/i, /webhook/i],
    component: 'settings-panel',
    response: () =>
      "Here are your **CWOS configuration options**. Customize your experience, manage integrations, and set up your workspace:",
    suggestions: ['View analytics', 'Contact support', 'See pricing'],
  },
  {
    intent: 'greeting',
    patterns: [/^hi\b/i, /^hello/i, /^hey/i, /^greet/i, /^good morning/i, /^good afternoon/i, /^what's up/i, /^howdy/i],
    response: () =>
      "Hey there! 👋 Great to have you here. I'm **CWOS**, your conversational interface to everything this platform offers.\n\nHere are some things I can help you with right now:",
    suggestions: ['Show me pricing', 'What are your features?', 'Book a demo', 'Sign up free'],
  },
];

// ── Fallback responses ─────────────────────────────────────────────────────

const fallbackResponses = [
  "Hmm, I'm not quite sure what you're looking for, but I'm happy to help! Could you try rephrasing that? Or pick one of these common topics:",
  "Interesting question! I want to make sure I give you the right information. Could you be a bit more specific? Here are some popular options:",
  "I want to help! Let me make sure I point you in the right direction. What aspect of CWOS are you most interested in?",
  "Great question — I just want to make sure I understand correctly. Are you looking for information about our pricing, features, or something else?",
];

// ── Detect Intent ──────────────────────────────────────────────────────────

export interface IntentResult {
  intent: Intent;
  component?: DynamicComponentType;
  response: string;
  suggestions: string[];
  confidence: number;
}

export function detectIntent(
  query: string,
  customIntents?: { trigger: string; response: string; component?: DynamicComponentType }[]
): IntentResult {
  const q = query.trim().toLowerCase();

  // Check custom intents first
  if (customIntents) {
    for (const ci of customIntents) {
      const regex = new RegExp(`\\b${ci.trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(q)) {
        return {
          intent: 'unknown',
          component: ci.component,
          response: ci.response,
          suggestions: ['See pricing', 'Book a demo', 'Sign up'],
          confidence: 1.0,
        };
      }
    }
  }

  // Score each pattern
  const scores: { pattern: IntentPattern; score: number }[] = intentPatterns.map((p) => {
    const score = p.patterns.reduce((acc, rx) => acc + (rx.test(q) ? 1 : 0), 0);
    return { pattern: p, score };
  });

  scores.sort((a, b) => b.score - a.score);
  const best = scores[0];

  if (best.score === 0) {
    // No match
    const fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    return {
      intent: 'unknown',
      response: fallback,
      suggestions: ['Show me pricing', 'What are your features?', 'Book a demo', 'Sign up free'],
      confidence: 0,
    };
  }

  const confidence = Math.min(best.score / 3, 1);
  const { intent, component, response, suggestions } = best.pattern;

  return {
    intent,
    component,
    response: response(query),
    suggestions,
    confidence,
  };
}

// ── Simulate streaming delay ───────────────────────────────────────────────

export function simulateTypingDelay(text: string): number {
  // Base 600ms + ~15ms per word, capped at 2000ms
  return Math.min(600 + (text.split(' ').length * 15), 2000);
}
