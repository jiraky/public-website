# Mattia Zago

**Cyber Security Engineer** · Ph.D. in Computer Science, specializing in Cyber Security and Artificial Intelligence · Verona, Italy

Website: <https://www.zagomattia.it> · [LinkedIn](https://www.linkedin.com/in/mattiazago)

## About

I’m a Cyber Security Engineer based in Verona, where I coordinate cyber defense activities at Oniverse. My focus is digital identity, cybersecurity and artificial intelligence, and making them work together in day-to-day operations.

I hold a Ph.D. from the University of Murcia. My research applied machine learning to security problems: detecting botnets and network intrusions, identifying social bots, and recognising users from their behaviour.

Before my current role I spent more than five years in technical consulting, as an IT consultant, data scientist, cyber security engineer and architect.

I also care about what engineers give back to their community. From 2022 to 2026 I served on the Council of the Ordine degli Ingegneri di Verona, as delegate for Digital Transition and Cybersecurity, and I write for its journal.

## Education

- Ph.D. in Computer Science, specializing in Cyber Security and Artificial Intelligence, University of Murcia, 2016–2021
- M.Sc. in Computer Science and Engineering, specializing in Cyber Security and Software Engineering, University of Verona, 2012–2015
- B.Sc. in Bioinformatics, University of Verona, 2009–2012

## Certifications

- [Certified Information Security Manager (CISM)](https://www.credly.com/badges/ea64f6dc-6782-4954-bd73-70aa22c8b03a/public_url), ISACA, 2026
- Certified engineer, Ordine degli Ingegneri di Verona, no. 4783, 2017
- ISO/IEC 27001 lead auditor

## Publications

The complete list is in [`papers/bibliography.bib`](https://www.zagomattia.it/papers/bibliography.bib). It is the source for the lists on the website.

How to read it:

- `author`, `title`, `year` and `month` identify and date each entry.
- `doi` resolves at `https://doi.org/<doi>`.
- `file` is a PDF path relative to `https://www.zagomattia.it/`.
- Entries whose `journal` is *Notiziario Ordine degli Ingegneri di Verona e Provincia* are professional articles in Italian, with English abstracts.
- Entries of type `@data`, or with `category = {code}`, are datasets and source code. `category = {talk}` marks a talk.

## Research areas

- **Botnet and DGA detection:** machine learning and natural language processing on algorithmically generated domain names, including detection at the network edge.
- **Network threat detection:** machine learning to analyse, detect and react to cyber threats in 5G, SDN and NFV environments.
- **Automotive security:** anomaly detection on Controller Area Network traffic and reverse engineering of CAN data.
- **Social bot detection:** identifying political social bots on Twitter, with the 2019 Spanish general election as a use case.
- **Continuous authentication:** recognising users from their behaviour, using Internet of Things devices and computer activity.
- **Open research datasets:** co-authored public datasets on domain names, CAN traffic, social bots and user behaviour.

## Ph.D. thesis

**Enhancing DGA-based botnet detection beyond 5G with on-edge machine learning.** University of Murcia, 2021. Supervised by Manuel Gil Pérez and Gregorio Martínez Pérez.

- [Full text (PDF)](https://www.zagomattia.it/papers/UniMurcia-PhDThesis-Zago2021-Enhancing_DGA-Based_Botnet_Detection_Beyond.pdf)
- [University of Murcia repository](https://hdl.handle.net/10201/111664)

### The problem

Infected devices in a botnet must reach a command and control server to receive instructions. Blocklists can stop fixed addresses, so malware uses domain generation algorithms (DGAs) to produce large numbers of pseudo-random domain names. The attacker only needs to register one of them.

The thesis analyses these generated names to catch a newly infected device at its first attempts to make contact, with methods that respect users’ privacy. It uses natural language processing to find the patterns in the names and deploys detection at the edge of the network.

### Contributions

1. **A survey of machine learning approaches:** supervised and unsupervised methods, their features, use cases and experiments, and the open research challenges.
2. **UMUDGA, a public dataset:** more than 30 million domain names from 50 malware classes. The analysis suggests that machine learning can identify the malware variant from the names it generates. [Code](https://github.com/Cyberdefence-Lab-Murcia/UMUDGA) · [Data](https://data.mendeley.com/datasets/y8ph45msv8)
3. **Detection as a service at the edge:** a virtualised proof of concept in which edge nodes receive a shared, pre-trained model, improve it with local data, and may contribute data or partial models back. The experiments indicate that detection at the edge is achievable, and plausibly on user devices in the future.

### How datasets were compared

Whether the data is synthetic or covers a wide range of malware families; representative and balanced; public, documented, extensible and verifiable; respectful of privacy; clean, consistently formatted and well labelled.

### Open question

Can we share anonymous and trustworthy profiles of generated domains, so that organizations can build detection models together without harming users’ privacy?

## Privacy

Last updated: December 26, 2026. This website sets no cookies and has no analytics, advertising or tracking tools. It collects and stores no personal information. It is hosted on GitHub Pages, and GitHub may process information such as IP addresses ([GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)). External links lead to third-party services with their own privacy practices.
