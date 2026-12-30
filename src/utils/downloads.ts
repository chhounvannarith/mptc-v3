import { EventItem, Language, PublicationItem } from '../data/types';

export function downloadPublicationBrief(pub: PublicationItem, lang: Language) {
  const title = pub.title[lang];
  const summary = pub.summary[lang];
  const content = [
    'KINGDOM OF CAMBODIA',
    'MINISTRY OF POSTS AND TELECOMMUNICATIONS (MPTC)',
    '================================================',
    '',
    `Document Code: ${pub.code}`,
    `Category: ${pub.type.toUpperCase()}`,
    `Publication Date: ${pub.date}`,
    `Pages: ${pub.pages} | Reference File Size: ${pub.fileSize}`,
    '',
    `TITLE: ${title}`,
    '',
    'EXECUTIVE SUMMARY:',
    summary,
    '',
    '------------------------------------------------',
    'Official Portal: https://mptc.gov.kh',
    'Address: Building 13, Monivong Blvd, Phnom Penh, Cambodia',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${pub.code}-brief.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadEventIcs(event: EventItem, lang: Language) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MPTC Cambodia//Official Portal//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@mptc.gov.kh`,
    `DTSTART;VALUE=DATE:${event.fullDateIso}`,
    `SUMMARY:${event.title[lang]}`,
    `DESCRIPTION:${event.description[lang]}`,
    `LOCATION:${event.location[lang]}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
