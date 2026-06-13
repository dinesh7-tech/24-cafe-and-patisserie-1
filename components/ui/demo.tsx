import React from 'react';
import { DeliveryScheduler } from '@/components/ui/delivery-scheduler';
import { MarqueeAnimation } from '@/components/ui/marquee-effect';

// 1. Delivery Scheduler Demo Component
const DeliverySchedulerDemo = () => {
  const availableTimes = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
    '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM'
  ];

  const handleSchedule = (dateTime: { date: Date; time: string }) => {
    alert(
      `Scheduled! \n\nDate: ${dateTime.date.toLocaleDateString()}\nTime: ${dateTime.time}`
    );
  };
  
  return (
    <div className="flex min-h-[500px] w-full items-center justify-center bg-background p-4">
      <DeliveryScheduler 
        timeSlots={availableTimes}
        timeZone="Asia/Kolkata (GMT +5:30)"
        onSchedule={handleSchedule}
        initialDate={new Date()}
      />
    </div>
  );
};

// 2. Marquee Effect Cafe Example Component
function MarqueeEffectDoubleExample() {
  return (
    <div className="flex flex-col gap-4 py-8 bg-zinc-950 w-full overflow-hidden">
      <MarqueeAnimation
        direction="left"
        baseVelocity={-3}
        className="bg-amber-600/10 text-amber-500 py-3 font-serif italic border-y border-amber-500/20 tracking-wider"
      >
        24 Cafe & Patisserie • Specialty Coffee • Artisan Pastries • Crafted Daily • 
      </MarqueeAnimation>
      <MarqueeAnimation
        direction="right"
        baseVelocity={-3}
        className="bg-stone-900 text-stone-200 py-3 font-sans uppercase tracking-widest text-3xl border-y border-stone-800"
      >
        Freshly Baked • Slow Evenings • Great Conversations • More Bites • More Love • 
      </MarqueeAnimation>
    </div>
  );
}

export { DeliverySchedulerDemo, MarqueeEffectDoubleExample };
