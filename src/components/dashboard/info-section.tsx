import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function InfoSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Information Hub</CardTitle>
        <CardDescription>Learn more about microplastics.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>About Microplastics</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Microplastics are tiny plastic particles less than 5mm in size. They originate from a variety of sources, including larger plastic debris that breaks down, microbeads in personal care products, and synthetic fibers from clothing.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Potential Hazards</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              These particles can be ingested by aquatic life, potentially accumulating up the food chain. The health effects on humans are still under research, but they can carry harmful chemicals and pathogens.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Mitigation Strategies</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Reducing plastic use, improving waste management, and developing advanced water filtration systems are key strategies. Supporting policies that limit single-use plastics also plays a crucial role.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
