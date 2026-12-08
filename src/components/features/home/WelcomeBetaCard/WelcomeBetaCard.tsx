import type { ReactNode } from "react";
import {
  Alert,
  Card,
  CardContent,
  CardHeader,
  Flex,
  Text,
} from "@/components/ui";
import type { TranslationDictionary } from "@/i18n/types";

export interface WelcomeBetaCardProps {
  t: TranslationDictionary;
  children: ReactNode;
}

export function WelcomeBetaCard({ t, children }: WelcomeBetaCardProps) {
  return (
    <Card>
      <CardHeader>
        <Flex direction="column" gap={1}>
          <Text variant="page-title">{t.home.title}</Text>
          <Text variant="subtitle" tone="secondary">
            {t.home.subtitle}
          </Text>
        </Flex>
      </CardHeader>

      <CardContent>
        <Flex direction="column" gap={4}>
          <Alert variant="warning">
            <Flex direction="column" gap={2}>
              <strong>{t.home.betaWarningTitle}</strong>
              <p>{t.home.betaWarningMessage}</p>
              <p>
                <strong>{t.home.betaDataLossNote}</strong>
              </p>
            </Flex>
          </Alert>

          {children}
        </Flex>
      </CardContent>
    </Card>
  );
}
