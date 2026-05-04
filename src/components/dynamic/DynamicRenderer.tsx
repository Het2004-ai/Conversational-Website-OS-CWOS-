import type { DynamicComponent } from '../../store/useCWOSStore';
import PricingTable from './PricingTable';
import FeatureGrid from './FeatureGrid';
import DemoForm from './DemoForm';
import SignupForm from './SignupForm';
import ContactForm from './ContactForm';
import ComparisonTable from './ComparisonTable';
import AnalyticsWidget from './AnalyticsWidget';
import HelpFAQ from './HelpFAQ';
import SettingsPanel from './SettingsPanel';

interface Props {
  component: DynamicComponent;
}

export default function DynamicRenderer({ component }: Props) {
  switch (component.type) {
    case 'pricing-table':
      return <PricingTable />;
    case 'feature-grid':
      return <FeatureGrid />;
    case 'demo-form':
      return <DemoForm />;
    case 'signup-form':
      return <SignupForm />;
    case 'contact-form':
      return <ContactForm />;
    case 'comparison-table':
      return <ComparisonTable />;
    case 'analytics-widget':
      return <AnalyticsWidget />;
    case 'help-faq':
      return <HelpFAQ />;
    case 'settings-panel':
      return <SettingsPanel />;
    default:
      return null;
  }
}
