import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Section,
  Text,
  Tailwind,
} from "@react-email/components";

interface WelcomeEmailProps {
  name?: string;
}

export const WelcomeEmail = ({
  name = "there",
}: WelcomeEmailProps) => {
  return (
    <Html>
      <Preview>Welcome!</Preview>
      <Tailwind>
        <Head />
        <Body className="bg-white font-sans my-auto mx-auto px-2">
          <Container className="border border-solid border-[#eaeaea] rounded-xl my-[40px] mx-auto p-[20px] max-w-[465px]">
            <Section className="mt-[32px]">
              {/* <Img
                src="https://via.placeholder.com/40"
                width="40"
                height="40"
                alt="Logo"
                className="my-0 mx-auto"
              /> */}
              <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
                Welcome to <strong>Your App</strong>
              </Heading>
            </Section>

            <Text className="text-black text-[14px] leading-[24px]">
              Hi {name},
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Thank you for joining us. We&apos;re excited to have you on board!
            </Text>
            
            <Section className="text-center mt-[32px] mb-[32px]">
              <Button
                className="bg-black rounded-lg text-white text-[14px] font-medium no-underline text-center px-6 py-3"
                href="#"
              >
                Go to Dashboard
              </Button>
            </Section>

            <Text className="text-black text-[14px] leading-[24px]">
              If you have any questions, feel free to reply to this email.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default WelcomeEmail;
