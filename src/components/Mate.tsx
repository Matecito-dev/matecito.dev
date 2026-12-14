export function Mate({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox={small ? "110 22 275 327" : "0 0 520 442"}
      aria-hidden="true"
      className={small ? "mark" : "mascot"}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {!small && (
        <>
          <ellipse
            cx="260"
            cy="411"
            rx="163"
            ry="9"
            fill="currentColor"
            stroke="none"
          />
          <g className="spark" fill="#ffbd42">
            <path d="M104 57 Q103 98 70 101 Q102 105 104 141 Q109 106 139 101 Q108 98 104 57Z" />
            <path d="M437 278 Q436 310 409 312 Q435 316 437 346 Q440 317 467 312 Q440 309 437 278Z" />
          </g>
          <path
            strokeWidth="4"
            d="M47 284h60m-33 19h47m-7 20h22M395 91l13-22m5 36 27-14M61 174l-15-10m22-3-10-19"
          />
          <g strokeWidth="17">
            <path d="M221 321Q220 368 146 373M286 316Q307 365 345 375" />
          </g>
          <g fill="#fffdf5">
            <path d="M163 356q-21 12-36-7c-21-25-58-9-66 15l93 40q16-14 9-48Z" />
            <path d="M61 364l93 40-5 9-94-40Z" fill="#ffbd42" />
            <path d="M324 370q20 0 31-22c11-25 58-19 58 27l-85 30q-12-15-4-35Z" />
            <path d="M328 405l85-30 4 10-85 30Z" fill="#ffbd42" />
            <path
              d="M124 349l-8 10m20-3-7 9m220-7 10 6m-4-16 10 7"
              strokeWidth="4"
            />
          </g>
          <path
            d="M153 218Q105 181 78 232M361 218Q416 249 446 183"
            strokeWidth="16"
          />
          <g fill="#fffdf5">
            <path d="M99 231c-11-18-40-16-48-6-16 23 6 44 16 34 5 9 18 6 19-5 12 7 20-2 13-10 12 1 13-12 0-13Z" />
            <path d="M67 259l-1-12m20 7-2-11" strokeWidth="4" />
            <g className="wave">
              <path d="M427 184c-15-6-31-43-16-46q9-2 18 14c-4-24-2-51 11-47q9 2 8 34c12-40 33-31 25-11l-7 19c19-24 36-8 17 13l-23 29Z" />
              <path d="M421 179q21 2 40 5l-4 14q-20 0-39-7Z" />
              <path d="M429 152q20-2 18 19" strokeWidth="4" />
            </g>
          </g>
        </>
      )}
      <g className="gourd">
        <path
          d="M158 142Q165 167 143 209C93 328 274 378 354 293Q394 244 354 176L352 139Z"
          fill="#4053fa"
        />
        <path
          d="M153 133Q244 98 353 127L358 153Q261 181 151 157Z"
          fill="#fffdf5"
        />
        <ellipse cx="253" cy="134" rx="103" ry="21" fill="#ffbf47" />
        <path
          d="M174 145Q223 106 326 144Q241 165 174 145Z"
          fill="currentColor"
        />
        <path
          d="M276 136L304 64Q307 54 322 50L364 30Q375 27 378 41L328 70 297 141Z"
          fill="#fffdf5"
        />
        <path d="M308 89l-10-4m6 17-10-4" />
        <g fill="#fffdf5">
          <ellipse cx="213" cy="218" rx="25" ry="37" />
          <ellipse cx="263" cy="216" rx="25" ry="37" />
        </g>
        <g fill="currentColor">
          <ellipse cx="204" cy="225" rx="11" ry="19" />
          <ellipse cx="254" cy="223" rx="11" ry="19" />
        </g>
        <path d="M193 269Q244 292 298 252Q254 337 193 269Z" fill="#fffdf5" />
        <path d="M184 276l15-16m90-13 17 9" />
        <path
          stroke="#fffdf5"
          strokeWidth="4"
          d="M155 253q1 20 19 36m155-86 8-8m0 20 8-8"
        />
      </g>
      {!small && (
        <g className="steam" strokeWidth="5">
          <path d="M211 96c-25-31 34-34 6-67m25 71c-16-19 24-28 10-48" />
        </g>
      )}
    </svg>
  );
}
