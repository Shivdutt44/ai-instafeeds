import {
  Card,
  Page,
  Text,
  Stack,
  Image,
  Box,
  Divider,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation } from "react-i18next";
import { support1, support2, support3, support4 } from "../assets";
import "../index.css";

const InstagramIcon = () => (
  <svg viewBox="0 0 20 20" style={{ width: "20px", height: "20px", fill: "white" }}>
    <path d="M10 2.2c2.5 0 2.8 0 3.8.1 1 .1 1.5.2 1.9.4.5.2.8.4 1.2.8.4.4.6.7.8 1.2.2.4.3.9.4 1.9.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 1-.2 1.5-.4 1.9-.2.5-.4.8-.8 1.2-.4.4-.7.6-1.2.8-.4.2-.9.3-1.9.4-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-1-.1-1.5-.2-1.9-.4-.5-.2-.8-.4-1.2-.8-.4-.4-.6-.7-.8-1.2-.2-.4-.3-.9-.4-1.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-1 .2-1.5.4-1.9.2-.5.4-.8.8-1.2.4-.4.7-.6 1.2-.8.4-.2.9-.3 1.9-.4 1-.1 1.3-.1 3.8-.1m0-1.6c-2.6 0-2.9 0-3.9.1-1.1.1-1.8.2-2.5.5-.7.3-1.3.6-1.8 1.2-.6.5-.9 1.1-1.2 1.8-.3.7-.4 1.4-.5 2.5-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.1 1.1.2 1.8.5 2.5.3.7.6 1.3 1.2 1.8.5.6 1.1.9 1.8 1.2.7.3 1.4.4 2.5.5 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c1.1-.1 1.8-.2 2.5-.5.7-.3 1.3-.6 1.8-1.2.6-.5.9-1.1 1.2-1.8.3-.7.4-1.4.5-2.5.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.1-1.1-.2-1.8-.5-2.5-.3-.7-.6-1.3-1.2-1.8-.5-.6-1.1-.9-1.8-1.2-.7-.3-1.4-.4-2.5-.5-1-.1-1.3-.1-3.9-.1z" />
  </svg>
);

const MetaIcon = () => (
  <svg viewBox="0 0 20 20" style={{ width: "22px", height: "16px" }}>
    <path
      fill="#0668E1"
      d="M15.4 3.5c-1.4 0-2.4.6-3.1 1.7-.7-1.1-1.7-1.7-3.1-1.7-2.3 0-4.2 1.8-4.2 4.1s1.9 4.1 4.2 4.1c1.4 0 2.4-.6 3.1-1.7.7 1.1 1.7 1.7 3.1 1.7 2.3 0 4.2-1.8 4.2-4.1s-1.9-4.1-4.2-4.1zm-6.2 4.1c0 1.3-1 2.4-2.3 2.4s-2.3-1.1-2.3-2.4 1-2.4 2.3-2.4 2.3 1.1 2.3 2.4zm6.2 2.4c-1.3 0-2.3-1.1-2.3-2.4s1-2.4 2.3-2.4 2.3 1.1 2.3 2.4-1 2.4-2.3 2.4z"
    />
  </svg>
);

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <Page narrowWidth>
      <TitleBar title="Instafeed Dashboard" />
      
      <div style={{ padding: "16px 0" }}>
        <Stack vertical spacing="extraTight">
          <Text variant="headingLg" as="h1" fontWeight="bold">Setup Instafeed</Text>
          <Text variant="bodyMd" color="subdued">
            Follow these steps to add your Instagram feed to your store and build trust with your customers.
          </Text>
          <Text variant="bodyMd" color="subdued">0 out of 2 steps completed</Text>
        </Stack>
      </div>

      <Box paddingBlockEnd="4">
        <Card>
          <Box padding="5">
            <Stack vertical spacing="loose">
              {/* Step 1 */}
              <Stack vertical spacing="tight">
                <Stack spacing="tight" alignment="center">
                  <div className="step-indicator" />
                  <Text variant="bodyMd" fontWeight="semibold">Connect your Instagram account</Text>
                </Stack>
                
                <div className="instafeed-step-active">
                  <Stack vertical spacing="loose">
                    <Text variant="bodyMd">
                      Start by connecting your Instagram account so we can import your posts and set up your feed.
                    </Text>
                    
                    <Stack spacing="tight" alignment="center">
                      <div className="instafeed-btn-instagram">
                        <InstagramIcon />
                        <span>Connect with Instagram</span>
                      </div>
                      <Box paddingInline="2">
                        <Text variant="bodyMd">or</Text>
                      </Box>
                      <div className="instafeed-btn-meta">
                        <MetaIcon />
                        <span>Connect with Meta for Business</span>
                      </div>
                    </Stack>
                  </Stack>
                </div>
              </Stack>

              <div style={{ margin: "4px 0" }}>
                <Divider />
              </div>

              {/* Step 2 */}
              <Stack spacing="tight" alignment="center">
                <div className="step-indicator" />
                <Text variant="bodyMd" fontWeight="semibold" color="subdued">Add Instafeed to your theme</Text>
              </Stack>
            </Stack>
          </Box>
        </Card>
      </Box>

      <Card>
        <Box padding="6">
          <Stack distribution="equalSpacing" alignment="center">
            <Stack vertical spacing="tight">
              <Text variant="bodyMd" fontWeight="bold">Mintt Studio support</Text>
              <Text variant="bodyMd">
                Having trouble? Our support team is always available to help you.
              </Text>
              <Box paddingBlockStart="2">
                <div className="instafeed-btn-meta" style={{ width: "fit-content", padding: "6px 12px", fontSize: "14px" }}>
                  <span>Contact support</span>
                </div>
              </Box>
            </Stack>
            
            <Stack spacing="tight">
              <div style={{ display: 'flex', gap: '8px' }}>
                <Image source={support1} alt="Support 1" className="instafeed-support-img" />
                <Image source={support2} alt="Support 2" className="instafeed-support-img" />
                <Image source={support3} alt="Support 3" className="instafeed-support-img" />
                <Image source={support4} alt="Support 4" className="instafeed-support-img" />
              </div>
            </Stack>
          </Stack>
        </Box>
      </Card>
    </Page>
  );
}
