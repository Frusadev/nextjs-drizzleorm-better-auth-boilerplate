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

interface VerifyEmailProps {
  url: string;
  email: string;
}

export const VerifyEmail = ({
  url = "https://example.com/verify",
  email = "user@example.com",
}: VerifyEmailProps) => {
  return (
    <Html>
      <Preview>Verify your email address</Preview>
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
                Verify your <strong>Email Address</strong>
              </Heading>
            </Section>
            
            <Text className="text-black text-[14px] leading-[24px]">
              Hello,
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              We received a request to verify your email address: <strong>{email}</strong>.
            </Text>
            
            <Section className="text-center mt-[32px] mb-[32px]">
              <Button
                className="bg-black rounded-lg text-white text-[14px] font-medium no-underline text-center px-6 py-3"
                href={url}
              >
                Verify Email
              </Button>
            </Section>
            
            <Text className="text-[#666666] text-[12px] leading-[24px]">
              If you didn&apos;t request this, you can safely ignore this email.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default VerifyEmail;
