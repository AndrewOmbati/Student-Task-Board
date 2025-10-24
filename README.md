# Student Task Board - README

## Overview

A modern, accessible, and responsive Progressive Web Application (PWA) built for the IST4035 Advanced Web Design & Applications course. This project demonstrates best practices in semantic HTML, accessibility (A11y), responsive design, and progressive web app development.

## Features

### Core Functionality
- **Task Management**: Create, complete, and delete tasks
- **Priority System**: High, medium, and low priority levels
- **Persistent Storage**: Local storage with personalized keys
- **Real-time Updates**: Dynamic task rendering with live updates

### Accessibility (WCAG 2.1 AA Compliant)
- **Screen Reader Support**: Comprehensive ARIA labels and live regions
- **Keyboard Navigation**: Full keyboard accessibility with focus management
- **High Contrast Mode**: Support for users with visual impairments
- **Reduced Motion**: Respects user's motion preferences
- **Semantic HTML**: Proper heading structure and landmark roles

### Responsive Design
- **Container Queries**: Modern responsive techniques
- **Fluid Typography**: Scales with user preferences using `clamp()`
- **Mobile-First**: Optimized for all device sizes
- **Touch-Friendly**: Appropriately sized interactive elements

### Progressive Web App
- **Service Worker**: Offline functionality and caching
- **Web App Manifest**: Installable on mobile devices
- **Cache Strategy**: Cache-first for static assets
- **Background Sync**: Future-ready for background operations

## Project Structure
text
task-board/
├── index.html          
├── styles.css         
├── app.js                
├── README.md          # Student-Task-Board
