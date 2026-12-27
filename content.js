/* Versioned, independently maintainable lesson content. Stable IDs preserve progress. */
window.MEISTER_CONTENT = {
  schemaVersion: 1,
  contentVersion: '1.0.0',
  lessons: [
    {
      id: 'm01-groessen', version: 1, title: 'Spannung, Strom, Widerstand', minutes: 20, level: 'Grundlagen', tags: ['Gleichstrom', 'Einheiten'], prereqs: [],
      intro: 'Nach längerer Praxispause wieder sicher zwischen Spannung, Strom und Widerstand unterscheiden.',
      theory: [
        {heading:'Drei Grundgrößen', text:'Die Spannung U wird in Volt (V), die Stromstärke I in Ampere (A) und der Widerstand R in Ohm (Ω) angegeben. Spannung treibt Strom durch einen geschlossenen Stromkreis.'},
        {heading:'Ohmsches Gesetz', text:'Bei einem ohmschen Widerstand gilt U = R · I. Daher I = U / R und R = U / I. Das gilt nicht unverändert für beliebige Wechselstrom-Lasten mit Phasenverschiebung.'},
        {heading:'Einheiten prüfen', text:'V / A = Ω. Wenn sich die gesuchte Einheit nicht ergibt, ist die Formel wahrscheinlich falsch umgestellt.'}
      ],
      exercises: [
        {id:'m01-e1', q:'Ein ohmscher Verbraucher erhält 230 V und nimmt 10 A auf. Wie groß ist R?', answer:23, unit:'Ω', tol:0.01, hint:'Gesucht ist R. Spannung durch Strom teilen.', solution:'R = U / I = 230 V / 10 A = 23 Ω.'},
        {id:'m01-e2', q:'Ein Widerstand mit 6 Ω liegt an 12 V. Wie groß ist I?', answer:2, unit:'A', tol:0.01, hint:'Strom = Spannung / Widerstand.', solution:'I = U / R = 12 V / 6 Ω = 2 A.'},
        {id:'m01-e3', q:'Durch einen 12-Ω-Widerstand fließen 2 A. Wie groß ist U?', answer:24, unit:'V', tol:0.01, hint:'Spannung = Widerstand · Strom.', solution:'U = R · I = 12 Ω · 2 A = 24 V.'}
      ]
    },
    {
      id:'m02-formeln', version:1, title:'Formeln sicher umstellen', minutes:20, level:'Grundlagen', tags:['Formelumstellen'], prereqs:['m01-groessen'],
      intro:'Nicht mehr auswendig raten: Gesuchte Größe freistellen und dann erst Zahlen einsetzen.',
      theory:[
        {heading:'Links steht die gesuchte Größe', text:'Aus U = R · I folgt durch Teilen beider Seiten durch R die Formel I = U / R. Teile immer die komplette andere Seite durch denselben Wert.'},
        {heading:'Größen vor Zahlen', text:'Schreibe zuerst die Formel auf, markiere die gesuchte Größe, stelle sie um, setze die Zahlen mit Einheiten ein und kontrolliere das Ergebnis.'}
      ],
      exercises:[
        {id:'m02-e1',q:'24 V liegen an, 6 A fließen. Bestimme R.',answer:4,unit:'Ω',tol:0.01,hint:'Stelle U = R · I nach R um.',solution:'R = U / I = 24 V / 6 A = 4 Ω.'},
        {id:'m02-e2',q:'Eine Last hat 46 Ω und zieht 5 A. Wie hoch ist U?',answer:230,unit:'V',tol:0.01,hint:'U ist bereits in U = R · I freigestellt.',solution:'U = 46 Ω · 5 A = 230 V.'},
        {id:'m02-e3',q:'Bei 48 V an 12 Ω: Wie hoch ist I?',answer:4,unit:'A',tol:0.01,hint:'Stelle U = R · I nach I um.',solution:'I = 48 V / 12 Ω = 4 A.'}
      ]
    },
    {
      id:'m03-leistung',version:1,title:'Leistung und elektrische Energie',minutes:20,level:'Grundlagen',tags:['Leistung','Energie'],prereqs:['m02-formeln'],
      intro:'Watt, Kilowatt und Kilowattstunden richtig unterscheiden.',
      theory:[
        {heading:'Leistung',text:'Bei Gleichstrom bzw. einer rein ohmschen Wechselstromlast gilt P = U · I. Leistung P hat die Einheit Watt (W). Bei anderen Wechselstromlasten wird zusätzlich der Leistungsfaktor relevant.'},
        {heading:'Energie',text:'E = P · t. Wenn P in Kilowatt und t in Stunden eingesetzt wird, erhält man kWh. 1 kW = 1.000 W. Die kWh beschreibt Energie, nicht Momentanleistung.'}
      ],
      exercises:[
        {id:'m03-e1',q:'Heizgerät: 230 V und 5 A. Wie hoch ist die Wirkleistung bei rein ohmscher Last?',answer:1150,unit:'W',tol:0.01,hint:'P = U · I.',solution:'P = 230 V · 5 A = 1.150 W.'},
        {id:'m03-e2',q:'Ein 2-kW-Heizgerät läuft 3 Stunden. Wie viel Energie wird benötigt?',answer:6,unit:'kWh',tol:0.01,hint:'Kilowatt mit Stunden multiplizieren.',solution:'E = 2 kW · 3 h = 6 kWh.'},
        {id:'m03-e3',q:'12 V und 3,5 A an rein ohmscher Last: Bestimme P.',answer:42,unit:'W',tol:0.01,hint:'Spannung mal Strom.',solution:'P = 12 V · 3,5 A = 42 W.'}
      ]
    },
    {
      id:'m04-widerstandsnetze',version:1,title:'Reihen- und Parallelschaltung',minutes:25,level:'Grundlagen',tags:['Netzwerke'],prereqs:['m03-leistung'],
      intro:'Ersatzwiderstände und daraus resultierende Ströme berechnen.',
      theory:[
        {heading:'Reihe',text:'Bei einer Reihenschaltung addieren sich die Widerstände: Rges = R1 + R2 + …. Durch alle Widerstände fließt derselbe Strom.'},
        {heading:'Parallel',text:'Für zwei parallele Widerstände gilt Rges = (R1 · R2) / (R1 + R2). An beiden Widerständen liegt die gleiche Spannung an.'},
        {heading:'Plausibilitätskontrolle',text:'Der Gesamtwiderstand von zwei positiven Parallelwiderständen ist kleiner als jeder einzelne Widerstand.'}
      ],
      exercises:[
        {id:'m04-e1',q:'10 Ω und 22 Ω sind in Reihe geschaltet. Rges?',answer:32,unit:'Ω',tol:0.01,hint:'In Reihe direkt addieren.',solution:'Rges = 10 Ω + 22 Ω = 32 Ω.'},
        {id:'m04-e2',q:'6 Ω und 3 Ω sind parallel geschaltet. Rges?',answer:2,unit:'Ω',tol:0.01,hint:'Produkt durch Summe.',solution:'Rges = (6 · 3) / (6 + 3) Ω = 2 Ω.'},
        {id:'m04-e3',q:'4 Ω und 8 Ω in Reihe liegen an 24 V. Wie groß ist I?',answer:2,unit:'A',tol:0.01,hint:'Erst Rges, dann I = U / Rges.',solution:'Rges = 4 Ω + 8 Ω = 12 Ω; I = 24 V / 12 Ω = 2 A.'}
      ]
    },
    {
      id:'m05-wechselstrom',version:1,title:'Wechselstrom verstehen',minutes:25,level:'Aufbau',tags:['Wechselstrom','Effektivwert'],prereqs:['m04-widerstandsnetze'],
      intro:'Effektivwert, Scheitelwert, Frequenz und Scheinleistung.',
      theory:[
        {heading:'Effektivwert und Scheitelwert',text:'Die Netzangabe 230 V ist der Effektivwert. Bei sinusförmiger Spannung gilt û = √2 · Ueff. Ohne Sinusform darf dieser Faktor nicht pauschal verwendet werden.'},
        {heading:'Frequenz und Zeit',text:'Die Periodendauer ist T = 1 / f. Bei 50 Hz ist T = 0,02 s = 20 ms.'},
        {heading:'Schein- und Wirkleistung',text:'Einphasig gilt S = U · I in VA. Die Wirkleistung P = U · I · cos φ in W. Der Leistungsfaktor ist bei ideal sinusförmigem Betrieb cos φ.'}
      ],
      exercises:[
        {id:'m05-e1',q:'Sinusspannung mit Ueff = 230 V: Wie groß ist der Scheitelwert û? Auf 2 Nachkommastellen.',answer:325.27,unit:'V',tol:0.02,hint:'Mit √2 multiplizieren.',solution:'û = √2 · 230 V ≈ 325,27 V.'},
        {id:'m05-e2',q:'50 Hz: Wie lange dauert eine Periode? Antwort in Millisekunden.',answer:20,unit:'ms',tol:0.01,hint:'T = 1 / f und anschließend Sekunden in ms umrechnen.',solution:'T = 1 / 50 s = 0,02 s = 20 ms.'},
        {id:'m05-e3',q:'230 V Effektivspannung und 10 A Effektivstrom: Welche Scheinleistung S ergibt sich einphasig?',answer:2300,unit:'VA',tol:0.01,hint:'S = U · I.',solution:'S = 230 V · 10 A = 2.300 VA.'}
      ]
    },
    {
      id:'m06-drehstrom',version:1,title:'Drehstrom berechnen',minutes:30,level:'Aufbau',tags:['Drehstrom','cos φ'],prereqs:['m05-wechselstrom'],
      intro:'Lernen, wann der √3-Faktor gebraucht wird und was Außenleiterspannung bedeutet.',
      theory:[
        {heading:'Außenleiter- und Stranggrößen',text:'In einem üblichen 230/400-V-Netz liegt zwischen zwei Außenleitern rund 400 V, zwischen Außenleiter und Neutralleiter rund 230 V. Für ein symmetrisches sinusförmiges System gilt ULL = √3 · ULN.'},
        {heading:'Drehstrom-Wirkleistung',text:'Für symmetrischen sinusförmigen Drehstrom gilt P = √3 · ULL · IL · cos φ. Hier ist ULL die Außenleiterspannung und IL der Außenleiterstrom.'},
        {heading:'Achtung',text:'Die Formeln gelten nicht unverändert für unsymmetrische Lasten, starke Oberschwingungen oder unbekannten Leistungsfaktor.'}
      ],
      exercises:[
        {id:'m06-e1',q:'Symmetrisch: P = 11 kW, ULL = 400 V, cos φ = 0,9. Bestimme IL auf 2 Nachkommastellen.',answer:17.64,unit:'A',tol:0.02,hint:'P durch (√3 · ULL · cos φ) teilen.',solution:'IL = 11.000 W / (√3 · 400 V · 0,9) ≈ 17,64 A.'},
        {id:'m06-e2',q:'Symmetrischer Drehstrom: ULL = 400 V, IL = 10 A, cos φ = 1. Bestimme P in kW auf 2 Stellen.',answer:6.93,unit:'kW',tol:0.02,hint:'Zuerst Leistung in W berechnen, dann durch 1.000.',solution:'P = √3 · 400 · 10 · 1 W ≈ 6.928,20 W = 6,93 kW.'},
        {id:'m06-e3',q:'Bei symmetrischen 400 V zwischen Außenleitern: Welcher theoretische Strangspannungs-Effektivwert ergibt sich, auf 2 Stellen?',answer:230.94,unit:'V',tol:0.02,hint:'400 V durch √3 teilen.',solution:'ULN = 400 V / √3 ≈ 230,94 V (Nennwert im Netz: 230 V).'}
      ]
    },
    {
      id:'m07-schutz',version:1,title:'Überstromschutz verstehen',minutes:25,level:'Aufbau',tags:['LS','Leitungsschutz'],prereqs:['m06-drehstrom'],
      intro:'Leitungsschutzschalter schützen vor Überlast und Kurzschluss. Auswahl ist mehr als ein Nennstrom.',
      theory:[
        {heading:'Warum LS-Schalter auslösen',text:'Thermische Auslösung reagiert auf länger anhaltenden Überstrom, elektromagnetische Schnellauslösung auf hohe Kurzschlussströme. Der LS misst nicht direkt die Leitungstemperatur.'},
        {heading:'B und C (Lernmodell)',text:'Die magnetische Auslösung eines LS mit Charakteristik B liegt typischerweise bei 3–5 × In, bei C bei 5–10 × In. Das sind Auslösebereiche, keine frei wählbaren Betriebsströme.'},
        {heading:'Praxisgrenze',text:'Für reale Stromkreise müssen Verlegeart, Strombelastbarkeit, Leitungslänge, Abschaltbedingungen, Kurzschlussausschaltvermögen und weitere Vorgaben individuell geprüft werden.'}
      ],
      exercises:[
        {id:'m07-e1',q:'Rechnerisch: 230 V · 16 A bei rein ohmscher Last. Welche Leistung in W?',answer:3680,unit:'W',tol:0.01,hint:'Einfach P = U · I verwenden.',solution:'P = 230 V · 16 A = 3.680 W. Das ist keine pauschale Empfehlung für Dauerlast.'},
        {id:'m07-e2',q:'B16-LS: Bei welchem Strom beginnt der typische magnetische Auslösebereich (3 × In)?',answer:48,unit:'A',tol:0.01,hint:'Den Nennstrom mit 3 multiplizieren.',solution:'3 · 16 A = 48 A. Der charakteristische Bereich reicht typischerweise bis 5 · In.'},
        {id:'m07-e3',q:'C16-LS: Welcher Strom entspricht 10 × In?',answer:160,unit:'A',tol:0.01,hint:'16 A mit 10 multiplizieren.',solution:'10 · 16 A = 160 A; dies ist die obere Grenze des typischen magnetischen Auslösebands.'}
      ]
    },
    {
      id:'m08-rcd',version:1,title:'RCD und Fehlerstrom',minutes:25,level:'Aufbau',tags:['RCD','Schutz'],prereqs:['m07-schutz'],
      intro:'Nicht am Gehäuse messen, sondern die Stromdifferenz erkennen.',
      theory:[
        {heading:'Differenzstrom',text:'Der RCD vergleicht die Summe der hin- und zurückfließenden Ströme. Bei bestimmtem Fehlerstrom entsteht ein Differenzstrom und der RCD löst aus. Er ersetzt keinen Überstromschutz.'},
        {heading:'Zusätzlicher Schutz',text:'Ein 30-mA-RCD wird unter festgelegten Voraussetzungen als zusätzlicher Schutz gegen elektrischen Schlag eingesetzt. Er ist kein allgemeiner Garant gegen jeden Elektrounfall.'},
        {heading:'Messpraxis',text:'Nennfehlerstrom, Auslösestrom und Auslösezeit sind verschiedene Kenngrößen. Ein Ergebnis muss anhand des konkreten Geräts und der einschlägigen Anforderungen beurteilt werden.'}
      ],
      exercises:[
        {id:'m08-e1',q:'30 mA entsprechen wie vielen Ampere?',answer:0.03,unit:'A',tol:0.0001,hint:'Durch 1.000 teilen.',solution:'30 mA / 1.000 = 0,03 A.'},
        {id:'m08-e2',q:'10 A fließen über den Außenleiter hin, 9,97 A über den Neutralleiter zurück. Wie hoch ist die Differenz in mA?',answer:30,unit:'mA',tol:0.01,hint:'Stromdifferenz bilden, dann mit 1.000 multiplizieren.',solution:'(10 − 9,97) A = 0,03 A = 30 mA.'},
        {id:'m08-e3',q:'12,00 A fließen hin und 11,96 A zurück. Wie groß ist der Differenzstrom in mA?',answer:40,unit:'mA',tol:0.01,hint:'Die Differenz beträgt einige Hundertstel Ampere.',solution:'(12,00 − 11,96) A = 0,04 A = 40 mA.'}
      ]
    },
    {
      id:'m09-pruefen',version:1,title:'Erstprüfung und Messgrößen',minutes:25,level:'Aufbau',tags:['Prüfen','Messen'],prereqs:['m08-rcd'],
      intro:'Besichtigen, Erproben, Messen – und Rechenwerte korrekt interpretieren.',
      theory:[
        {heading:'Erstprüfung',text:'Für die Erstprüfung von Niederspannungsanlagen wird systematisch besichtigt, erprobt und gemessen. Die Dokumentation muss zur konkreten Anlage und zur geltenden Normfassung passen.'},
        {heading:'Schleifenimpedanz und Strom',text:'Ein theoretischer prospektiver Strom lässt sich in einem stark vereinfachten Lernmodell aus I = U / Z abschätzen. Ein realer Prüfnachweis erfordert normgerechte Messung und Bewertung.'},
        {heading:'Isolationswiderstand',text:'Einheiten beachten: 1 MΩ = 1.000.000 Ω. Prüfspannungen und Mindestwerte dürfen nicht aus diesen Rechenübungen abgeleitet werden.'}
      ],
      exercises:[
        {id:'m09-e1',q:'Ein Isolationswiderstand beträgt 5 MΩ. Wie viel Ohm sind das?',answer:5000000,unit:'Ω',tol:1,hint:'Mega bedeutet eine Million.',solution:'5 MΩ = 5 · 1.000.000 Ω = 5.000.000 Ω.'},
        {id:'m09-e2',q:'Reines Lernmodell: U = 230 V und Z = 0,8 Ω. Welcher rechnerische Strom in A ergibt sich?',answer:287.5,unit:'A',tol:0.01,hint:'Wie beim Ohmschen Gesetz U / Z.',solution:'I = 230 V / 0,8 Ω = 287,5 A. Kein Ersatz für Schleifenimpedanzmessung oder Abschaltnachweis.'},
        {id:'m09-e3',q:'Reines Rechenbeispiel: 500 V liegen an 0,5 MΩ. Wie groß ist I in mA?',answer:1,unit:'mA',tol:0.01,hint:'MΩ in Ω und A in mA umrechnen.',solution:'I = 500 V / 500.000 Ω = 0,001 A = 1 mA. Dies ist keine Empfehlung für eine Prüfspannung.'}
      ]
    },
    {
      id:'m10-kalkulation',version:1,title:'Auftragskalkulation',minutes:25,level:'Meister-Einstieg',tags:['Kaufmännisch','Teil III'],prereqs:['m09-pruefen'],
      intro:'Rechenwege für Material, Arbeit und Gemeinkosten nachvollziehen.',
      theory:[
        {heading:'Einfacher Angebotspreis',text:'Ein Grundmodell: Nettopreis = Materialkosten + Arbeitsstunden · Stundenverrechnungssatz. Reale Angebote brauchen zusätzlich Risiko, Gemeinkosten, Gewinn, Steuern und weitere betriebliche Faktoren.'},
        {heading:'Aufschlag und Marge',text:'Ein Aufschlag von 20 % auf Kosten ist nicht dasselbe wie eine Gewinnmarge von 20 % auf den Verkaufspreis.'},
        {heading:'Mehrwertsteuer',text:'In den Aufgaben wird der übliche Umsatzsteuersatz von 19 % ausschließlich als Rechenannahme genutzt. Steuerrechtliche Sonderfälle werden später behandelt.'}
      ],
      exercises:[
        {id:'m10-e1',q:'Material 180 €, Arbeit 4 h zu 55 €/h. Wie hoch ist die einfache Nettosumme?',answer:400,unit:'€',tol:0.01,hint:'180 € plus Stunden mal Stundensatz.',solution:'180 € + 4 · 55 € = 400 € netto.'},
        {id:'m10-e2',q:'400 € netto zuzüglich angenommener 19 % Umsatzsteuer. Wie hoch ist brutto?',answer:476,unit:'€',tol:0.01,hint:'Nettobetrag mit 1,19 multiplizieren.',solution:'400 € · 1,19 = 476 € brutto.'},
        {id:'m10-e3',q:'400 € direkte Kosten mit 20 % Zuschlag auf die Kosten: Welcher Zielpreis ergibt sich?',answer:480,unit:'€',tol:0.01,hint:'Mit 1,20 multiplizieren; Zuschlag ist keine Gewinnmarge.',solution:'400 € · 1,20 = 480 €. Das entspricht 20 % Kostenaufschlag.'}
      ]
    }
  ]
};
