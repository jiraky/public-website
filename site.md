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

**Enhancing DGA-based botnet detection beyond 5G with on-edge machine learning.** Ph.D. thesis, University of Murcia; defended 22 July 2021. The research was conducted on behalf of the University of Murcia within the [CyberDataLab](https://cyberdatalab.um.es/) research group.

**Supervisors**

- [Manuel Gil Pérez](https://portalinvestigacion.um.es/investigadores/331444/detalle)
- [Gregorio Martínez Pérez](https://portalinvestigacion.um.es/investigadores/332319/detalle)

**European experts**

- [Georgios Kambourakis](https://www.icsd.aegean.gr/gkamb)
- [Jose M. Such](https://www.kcl.ac.uk/people/jose-such)

**Examining committee**

- [Víctor A. Villagrá](https://orcid.org/0000-0002-7067-6968)
- [Lorenzo Fernández Maimó](https://portalinvestigacion.um.es/investigadores/332842/detalle)
- [Michele Carminati](https://www.deib.polimi.it/eng/people/details/642676)

### Research problem and scope

A botnet typically moves through infection, connection, control and multiplication. This dissertation focuses on the connection stage: after infection, a device must contact a command-and-control (C&C) server to receive instructions, download second-stage payloads or carry out malicious actions. Botnets such as Mirai, Roboto and Kraken illustrate the ongoing threat. Defenders have used IP blacklisting and domain sinkholing, but domain generation algorithms (DGAs) let malware create large numbers of pseudo-random fully qualified domain names (FQDNs). An attacker needs to register only one generated name for infected devices to find the C&C server.

The thesis studies algorithmically generated domain names (AGDs) and develops machine-learning methods to identify their patterns early, using natural language processing (NLP) and privacy-aware analysis. Its goal is scalable detection at the network edge, including in 5G and beyond-5G environments.

The work has two connected objectives: to characterise DGA-based botnet detection through a survey of prior research, data sources and machine-learning approaches; and to advance practical detection by developing methods and technologies for analysing AGD patterns and deploying detection at the network edge. The dissertation is a compendium of three self-contained research chapters combining a literature survey, data-source analysis, framework design, experiments and evaluation.

### Contributions

1. **Survey of machine-learning approaches:** The first chapter surveys significant published work from the preceding decade, covering supervised, unsupervised and mixed approaches. It compares task formulation, feature selection, use cases and experiments, and identifies open challenges for formal and reproducible study of AGDs. The surveyed work is considered across six dimensions: learning approach; model task (including anomaly detection, correlation, and binary or multiclass classification); comparison with prior work; real-time and scale suitability; reported results; and feature family (context-free, context-aware or featureless).
2. **Dataset comparison and UMUDGA:** The second chapter compares published data sources and introduces UMUDGA, the University of Murcia Domain Generation Algorithm dataset, with more than 30 million FQDNs across 50 malware classes. The dissertation presents it as a comprehensive, balanced and up-to-date collection at the time of publication. Exploratory analysis investigates whether machine learning can distinguish malware variants from patterns in their generated domain names.
3. **Detection as a security service at the edge:** The third chapter presents a virtualised proof of concept for deploying DGA-based botnet detection as a security service. Its cloud-and-edge architecture supports multiple isolated edge domains. Each receives a shared pre-trained model, can augment it with local data, and may contribute data or partial models to a later shared training iteration. The experiments investigate scalable detection in 5G and beyond and its potential deployment closer to end-user equipment.

The multiclass experiment evaluates a Random Forest classifier on UMUDGA malware variants. The confusion matrix shows strong classification for most classes, while revealing clusters of variants whose generated domains are harder to distinguish.

### Dataset evaluation criteria

The thesis compares datasets using nine properties:

- **PR_SYNT — Synthetic construction:** samples are artificially generated or assembled from multiple sources.
- **PR_GNRL — Generality:** broad malware-family coverage and data volume representative of real-world use.
- **PR_RPST — Representativeness:** enough instances in each category to reflect the larger population.
- **PR_BLNC — Balance:** comparable sample counts across categories.
- **PR_EXTS — Extensibility:** public, documented data that others can reuse, combine or extend.
- **PR_VRFB — Verifiability:** means to check consistency, accuracy and authenticity and support reproducibility.
- **PR_PROR — Privacy protection:** avoids privacy-harming content and privacy-invasive use.
- **PR_MLRD — Machine-learning readiness:** clean samples, consistent formats and suitability for common tools.
- **PR_LABL — Labelling:** documented class attributes at useful levels of granularity.

### Open question

Can researchers share anonymous, exchangeable and trustworthy profiles of generated domains, enabling organizations to build collaborative or federated detection models without compromising user privacy?

### Keywords and acknowledgements

Domain generation algorithms; machine learning; security as a service; natural language processing; edge AI; 5G; beyond 5G.

The research was funded by INCIBE and the University of Murcia. It also included a visiting Ph.D. period at Politecnico di Milano.

- [UMUDGA source code](https://github.com/Cyberdefence-Lab-Murcia/UMUDGA)
- [UMUDGA dataset](https://data.mendeley.com/datasets/y8ph45msv8)
- [Full thesis (PDF)](https://www.zagomattia.it/papers/UniMurcia-PhDThesis-Zago2021-Enhancing_DGA-Based_Botnet_Detection_Beyond.pdf)
- [University of Murcia repository record](https://hdl.handle.net/10201/111664)

## Privacy

Last updated: December 26, 2026. This website sets no cookies and has no analytics, advertising or tracking tools. It collects and stores no personal information. It is hosted on GitHub Pages, and GitHub may process information such as IP addresses ([GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)). External links lead to third-party services with their own privacy practices.
