import { Clock } from 'lucide-react';

interface TimeSlotPickerProps {
  hours: string[];
  selectedTime: string;
  onSelect: (time: string) => void;
}

export const TimeSlotPicker = ({ hours, selectedTime, onSelect }: TimeSlotPickerProps) => {
  return (
    <div>
      <h3 className="font-semibold text-gray-900 text-lg mb-5 flex items-center gap-2">
        <Clock size={22} className="text-clinic-500" /> Selecciona una hora
      </h3>
      <div className="flex flex-wrap gap-3">
        {hours.map(h => {
          const isSelected = selectedTime === h;
          return (
            <button
              key={h}
              onClick={() => onSelect(h)}
              className={`px-6 py-3 rounded-xl text-base font-medium border-2 transition-all ${
                isSelected
                  ? 'bg-clinic-500 text-white border-clinic-500 shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-clinic-300 hover:bg-clinic-50'
              }`}
            >
              {h}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface WeekDayPickerProps {
  days: string[];
  selectedDay: string;
  onSelect: (day: string) => void;
}

export const WeekDayPicker = ({ days, selectedDay, onSelect }: WeekDayPickerProps) => {
  return (
    <div>
      <h3 className="font-semibold text-gray-900 text-lg mb-5">Selecciona un día</h3>
      <div className="flex flex-wrap gap-3">
        {days.map(d => {
          const isSelected = selectedDay === d;
          return (
            <button
              key={d}
              onClick={() => onSelect(d)}
              className={`px-6 py-3.5 rounded-xl text-base font-medium border-2 transition-all ${
                isSelected
                  ? 'bg-clinic-500 text-white border-clinic-500 shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-clinic-300 hover:bg-clinic-50'
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
};
