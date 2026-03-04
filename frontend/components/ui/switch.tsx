import { cn } from '@/lib/utils';
import * as SwitchPrimitive from '@rn-primitives/switch';
import * as React from 'react';
import { Platform } from 'react-native';

function Switch({
  className,
  ...props
}: SwitchPrimitive.RootProps & React.RefAttributes<SwitchPrimitive.RootRef>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'peer h-6 w-11 shrink-0 rounded-full border-2 border-transparent bg-input',
        props.checked && 'bg-primary',
        props.disabled && 'opacity-50',
        Platform.select({
          web: 'outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
        }),
        className
      )}
      {...props}>
      <SwitchPrimitive.Thumb
        className={cn(
          'h-5 w-5 rounded-full bg-background shadow',
          props.checked ? 'translate-x-5' : 'translate-x-0',
          Platform.select({
            web: 'transition-transform',
          })
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
