'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Rule, RuleGroup } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import type { Control, FieldErrors, UseFieldArrayReturn } from 'react-hook-form';
import { useFieldArray, Controller } from 'react-hook-form';
import type { z } from 'zod';
import type { campaignSchema } from './create-campaign-form';

type FormValues = z.infer<typeof campaignSchema>;

interface RuleBuilderProps {
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
}

const RuleRow = ({ control, path, index, remove }: { control: Control<FormValues>, path: string, index: number, remove: (index: number) => void }) => {
  return (
    <div className="flex items-center gap-2">
      <Controller
        control={control}
        name={`${path}.field`}
        render={({ field }) => (
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <SelectTrigger><SelectValue placeholder="Field" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="spend">Spend</SelectItem>
              <SelectItem value="visits">Visits</SelectItem>
              <SelectItem value="inactive_days">Inactive Days</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
      <Controller
        control={control}
        name={`${path}.operator`}
        render={({ field }) => (
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <SelectTrigger><SelectValue placeholder="Operator" /></SelectTrigger>
            <SelectContent>
              <SelectItem value=">">&gt;</SelectItem>
              <SelectItem value="<">&lt;</SelectItem>
              <SelectItem value="=">=</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
      <Controller
        control={control}
        name={`${path}.value`}
        render={({ field }) => <Input type="number" placeholder="Value" {...field} onChange={e => field.onChange(e.target.value)} />}
      />
      <Button variant="ghost" size="icon" onClick={() => remove(index)} type="button">
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
};


const RuleGroupComponent = ({ control, path, errors, level = 0 }: { control: Control<FormValues>, path: string, errors: FieldErrors<FormValues>, level?: number }) => {
    const { fields, append, remove } = useFieldArray({
        control,
        name: `${path}.rules` as any
    });

    const isRoot = level === 0;

    return (
        <Card className={cn(isRoot ? "border-primary border-2" : "bg-muted/50")}>
            <CardContent className="p-4">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                         <Controller
                            control={control}
                            name={`${path}.condition`}
                            render={({ field }) => (
                                <div className="flex items-center gap-2">
                                <Button
                                    type="button"
                                    variant={field.value === 'AND' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => field.onChange('AND')}
                                >
                                    AND
                                </Button>
                                <Button
                                    type="button"
                                    variant={field.value === 'OR' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => field.onChange('OR')}
                                >
                                    OR
                                </Button>
                                </div>
                            )}
                        />
                         <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => append({ id: crypto.randomUUID(), field: 'spend', operator: '>', value: '0' })}
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Add Rule
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 pl-4 border-l-2">
                        {fields.map((field, index) => {
                           return (
                             <RuleRow key={field.id} control={control} path={`${path}.rules.${index}`} index={index} remove={remove} />
                           )
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};


export const RuleBuilder = ({ control, errors }: RuleBuilderProps) => {
  return (
    <div className="space-y-4">
      <RuleGroupComponent control={control} path="audience_rules" errors={errors} />
    </div>
  );
};
