"use client";

import { useState } from "react";
import Image from "next/image";
import { Arrow, Photo, imageSrc } from "./editorial";

const events = [
  {
    date: "2027-02-11", day: "11 Feb", title: "The Long Table", location: "Soho, London",
    image: "table", alt: "Wine and food on a candlelit dinner table",
    description: "One table, twelve seats and an evening to see where the conversation goes.",
  },
  {
    date: "2027-03-04", day: "04 Mar", title: "The Work in Progress", location: "Clerkenwell, London",
    image: "salon-evening", alt: "Founders talking around a walnut table in a warmly lit room",
    description: "Bring one open question from your business. Leave with perspectives from people who have wrestled with something similar.",
  },
  {
    date: "2027-04-16", day: "16 Apr", title: "Out of Office", location: "East Sussex",
    image: "retreat", alt: "Friends gathered for a meal outside",
    description: "A weekend in the country with long walks, time to think and dinner together at the end of the day.",
  },
];

export function EventList() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const preview = hovered ?? selected;

  return (
    <div className="events-grid">
      <ul className="event-list" onPointerLeave={() => setHovered(null)}>
        {events.map((event, index) => {
          const active = selected === index;
          const inlineId = `event-preview-${event.date}`;

          return (
            <li key={event.date}>
              <button
                type="button"
                className="event-row"
                aria-pressed={active}
                aria-controls={`${inlineId} event-preview`}
                onPointerEnter={(pointer) => { if (pointer.pointerType === "mouse") setHovered(index); }}
                onClick={() => { setSelected(index); setHovered(null); }}
              >
                <time dateTime={event.date}>{event.day}</time>
                <span className="event-info"><strong>{event.title}</strong><span>{event.location}</span></span>
                <Arrow />
              </button>
              <div id={inlineId} className="event-preview event-preview-inline" hidden={!active}>
                {active && <>
                  <Photo className="event-photo" file={event.image} alt={event.alt} sizes="100vw" />
                  <p>{event.description}</p>
                </>}
              </div>
            </li>
          );
        })}
      </ul>
      <div id="event-preview" className="event-preview event-preview-wide">
        <div className="photo event-photo">
          {events.map((event, index) => (
            <Image
              key={event.date} src={imageSrc(event.image)} alt={preview === index ? event.alt : ""}
              aria-hidden={preview !== index} className={preview === index ? "is-visible" : undefined}
              fill sizes="35vw"
            />
          ))}
        </div>
        <p aria-live={hovered === null ? "polite" : "off"}>{events[preview].description}</p>
      </div>
    </div>
  );
}
