---
title: "Campus Enterprise LAN Topology Simulation"
slug: "enterprise-network-topology"
status: "Concept"
category: "Networking & IT"
techStack: ["Cisco Packet Tracer", "VLAN", "OSPF", "DHCP", "Switch Security", "IPv4/IPv6"]
featured: true
thumbnail: "/images/projects/enterprise-network-topology/thumb.png"
screenshots: []
repository: "https://github.com/josephat098"
liveDemo: ""
startDate: "2026-12"
summary: "A multi-department enterprise campus network simulation designed in Cisco Packet Tracer featuring inter-VLAN routing, dynamic DHCP, and switch port security."
---

## The Problem

Campus computer networks hosting administrative, academic, and student traffic on a flat network suffer from broadcast saturation, security risks where student terminals can reach financial databases, and inefficient IP address exhaustion.

## The Solution

Designed and simulated a segmented multi-tier enterprise network topology in Cisco Packet Tracer. The architecture isolates traffic across departmental VLANs, implements Router-on-a-Stick inter-VLAN routing, provides automated IP allocation via centralized DHCP relay, and enforces switch-level port security against unauthorized MAC address spoofing.

## My Contribution

- Architected the logical and physical network topology spanning core, distribution, and access layers.
- Formulated a comprehensive IPv4 VLSM addressing table dividing a `/24` network into optimized departmental subnets.
- Configured Cisco Catalyst 2960 switches with 802.1Q trunking, access ports, and native VLAN isolation.
- Implemented Cisco 2911 router sub-interfaces for inter-VLAN routing and configured DHCP pools.
- Enforced switch port security (MAC address sticky limits and violation shutdown modes).

## Key Challenge & Resolution

**Challenge:** Departmental workstations were failing to acquire DHCP leases across routed sub-interfaces.

**Resolution:** Identified that DHCP broadcast requests do not traverse router boundaries by default. Configured `ip helper-address` on the respective router sub-interfaces to convert DHCP broadcasts into directed unicast packets targeted at the central DHCP server.

## Current Progress

- Fully simulated and verified in Cisco Packet Tracer with 100% end-to-end ping reachability between authorized subnets.
- Access Control Lists (ACLs) verified to block unauthorized cross-VLAN traffic to the administrative database segment.
- *Built Features:* 802.1Q trunking, Inter-VLAN routing, DHCP relay agent, Switch port security.

## Lessons Learned

- Deepened practical understanding of Ethernet frame encapsulation and VLAN tagging under IEEE 802.1Q.
- Mastery of Cisco IOS command-line interface (CLI) for device bootstrapping, interface configuration, and diagnostic verification (`show ip route`, `show interfaces trunk`, `show mac address-table`).

## What's Next

- Implement dynamic routing protocol (OSPF single-area) for multi-router WAN failover.
- Deploy dual-stack IPv4 and IPv6 simultaneous routing across all departmental segments.
