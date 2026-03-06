import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import $log from 'hlog';

/**
 * Dela AI Assistant Component
 *
 * This component integrates the Deltek Assistant (Dela) chatbot into the TIP application.
 * It wraps the Dela web component and provides integration with TIP's Angular services.
 *
 * Architecture:
 * - Uses Dela's web component (<deltek-assistant>) under the hood
 * - Provides authentication bridge between TIP and Dela
 * - Isolated component - no impact on existing TIP functionality
 *
 * @author Ramesh
 * @version 1.0.0
 */
@Component({
    selector: 'dela-assistant',
    templateUrl: './delaAssistant.component.html',
    styleUrls: ['./delaAssistant.component.css'],
    standalone: true,  // Converted to standalone for use in standalone AppComponent
    imports: [CommonModule],  // Required for *ngIf and other common directives
    schemas: [CUSTOM_ELEMENTS_SCHEMA]  // Required to use custom web components like <deltek-assistant>
})
export class DelaAssistantComponent implements OnInit, AfterViewInit, OnDestroy {

    // Services
    angularDataService: AngularDataService;
    tipSharedService: TipSharedService;

    // Component state
    isInitialized: boolean = false;
    userData: any;
    vari: any[];

    // Dela configuration
    // TIP Integration: Use TIP's backend proxy endpoint
    // This endpoint should proxy requests to the actual Dela API service
    // Following TIP's pattern: http://localhost:8080/TipQAWeb/sm/dela
    delaEndpoint: string = 'http://localhost:8080/TipQAWeb/sm/dela'; // TIP backend proxy endpoint
    delaEnabled: boolean = true; // Feature flag - can be controlled via settings

    @ViewChild('delaContainer', { static: false }) delaContainer: ElementRef;

    constructor(tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.tipSharedService = tipSharedService;

        $log.info('[Dela Assistant] Component constructor initialized');
    }

    ngOnInit(): void {
        try {
            // Get user data from TIP's Angular service
            this.userData = this.angularDataService.getUser()?.getUserData();
            this.vari = this.angularDataService.returnLanguage();

            if (!this.userData) {
                $log.warn('[Dela Assistant] No user data available, Dela will not be initialized');
                this.delaEnabled = false;
                return;
            }

            // Check if user has access to Dela (you can add permission check here)
            // Example: if (!this.userData.hasDelaAccess) { this.delaEnabled = false; }

            $log.info('[Dela Assistant] Component initialized for user:', this.userData.loginId);
        } catch (error) {
            $log.error('[Dela Assistant] Error during initialization:', error);
            this.delaEnabled = false;
        }
    }

    ngAfterViewInit(): void {
        if (!this.delaEnabled) {
            return;
        }

        try {
            // Import the Dela web component modules
            this.loadDelaWebComponent();
        } catch (error) {
            $log.error('[Dela Assistant] Error loading Dela web component:', error);
        }
    }

    /**
     * Load the Dela web component dynamically
     * This imports the Dela JavaScript modules and initializes the custom element
     */
    async loadDelaWebComponent(): Promise<void> {
        try {
            // Load the Dela web component scripts from the build output path
            // The /dela/ path is configured in angular.json assets
            const delaScriptPath = '/TipQAWeb/views/dela/index.js';

            if (!window.customElements.get('deltek-assistant')) {
                $log.info('[Dela Assistant] Loading Dela web component from:', delaScriptPath);

                // Load the Dela web component scripts
                await this.loadScript(delaScriptPath);

                // Wait a bit for custom elements to register
                await this.waitForCustomElement('deltek-assistant', 5000);

                $log.info('[Dela Assistant] Web component scripts loaded and registered successfully');
            } else {
                $log.info('[Dela Assistant] Web component already registered');
            }

            // Set up authentication bridge
            this.setupAuthenticationBridge();

            // Wait for the DOM element to be ready
            await this.waitForDelaElement();

            // Initialize the web component
            this.initializeDelaWebComponent();

            this.isInitialized = true;

        } catch (error) {
            $log.error('[Dela Assistant] Failed to load Dela web component:', error);
            this.delaEnabled = false;
        }
    }

    /**
     * Load a script dynamically
     */
    private loadScript(src: string): Promise<void> {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.type = 'module';
            script.src = src;
            script.onload = () => resolve();
            script.onerror = (error) => reject(error);
            document.head.appendChild(script);
        });
    }

    /**
     * Wait for a custom element to be defined
     */
    private waitForCustomElement(tagName: string, timeout: number = 5000): Promise<void> {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();

            const checkElement = () => {
                if (window.customElements.get(tagName)) {
                    $log.info(`[Dela Assistant] Custom element '${tagName}' is registered`);
                    resolve();
                } else if (Date.now() - startTime > timeout) {
                    reject(new Error(`Timeout waiting for custom element '${tagName}' to register`));
                } else {
                    setTimeout(checkElement, 100);
                }
            };

            checkElement();
        });
    }

    /**
     * Wait for the Dela DOM element to be ready
     */
    private waitForDelaElement(timeout: number = 5000): Promise<void> {
        return new Promise((resolve) => {
            const startTime = Date.now();

            const checkElement = () => {
                const delaElement = this.delaContainer?.nativeElement?.querySelector('deltek-assistant');
                if (delaElement) {
                    $log.info('[Dela Assistant] Dela DOM element is ready');
                    resolve();
                } else if (Date.now() - startTime > timeout) {
                    $log.warn('[Dela Assistant] Timeout waiting for Dela DOM element, continuing anyway');
                    resolve(); // Don't reject, just continue
                } else {
                    setTimeout(checkElement, 100);
                }
            };

            checkElement();
        });
    }

    /**
     * Set up authentication bridge between TIP and Dela
     * This makes TIP's authentication token available to the Dela web component
     */
    setupAuthenticationBridge(): void {
        try {
            // Get TIP's authentication token
            // You may need to adjust this based on how TIP stores authentication
            const authToken = this.getAuthToken();

            if (authToken) {
                // Make token available to Dela's auth.js via window context
                (window as any).tipAuthToken = authToken;
                $log.info('[Dela Assistant] Authentication bridge established');
            } else {
                $log.warn('[Dela Assistant] No authentication token available');
            }

            // Also make TIP user context available
            (window as any).tipUserContext = {
                loginId: this.userData?.loginId,
                firstName: this.userData?.firstName,
                lastName: this.userData?.lastName,
                businessUnit: this.userData?.businessUnit,
                email: this.userData?.email
            };

        } catch (error) {
            $log.error('[Dela Assistant] Error setting up authentication bridge:', error);
        }
    }

    /**
     * Get authentication token from TIP
     * Adjust this method based on how TIP stores authentication tokens
     */
    private getAuthToken(): string | null {
        try {
            // Option 1: Check if token is stored in userData
            if (this.userData?.token) {
                return this.userData.token;
            }

            // Option 2: Check if token is stored in authToken field
            if (this.userData?.authToken) {
                return this.userData.authToken;
            }

            // Option 3: Try to get from session storage
            const sessionToken = sessionStorage.getItem('authToken');
            if (sessionToken) {
                return sessionToken;
            }

            // Option 4: Check if TIP uses a different authentication method
            // You may need to adjust this based on TIP's actual auth implementation

            return null;
        } catch (error) {
            $log.error('[Dela Assistant] Error getting auth token:', error);
            return null;
        }
    }

    /**
     * Initialize the Dela web component
     * Sets up event listeners and configuration
     */
    initializeDelaWebComponent(): void {
        try {
            // Get the deltek-assistant element
            const delaElement = this.delaContainer?.nativeElement?.querySelector('deltek-assistant');

            if (delaElement) {
                // Set endpoint attribute if needed
                if (this.delaEndpoint) {
                    delaElement.setAttribute('endpoint', this.delaEndpoint);
                }

                // Set up any custom event listeners
                this.setupEventListeners(delaElement);

                $log.info('[Dela Assistant] Web component initialized successfully');
            } else {
                $log.warn('[Dela Assistant] Could not find deltek-assistant element');
            }

        } catch (error) {
            $log.error('[Dela Assistant] Error initializing web component:', error);
        }
    }

    /**
     * Set up event listeners for Dela web component
     */
    private setupEventListeners(delaElement: any): void {
        // You can add custom event listeners here if needed
        // For example, to track when users interact with Dela

        // Example: Log when Dela is opened/closed
        // delaElement.addEventListener('dela-opened', () => {
        //     $log.info('[Dela Assistant] User opened Dela chat');
        // });
    }

    /**
     * Programmatically open Dela chat
     * This method can be called from other TIP components if needed
     */
    public openDelaChat(): void {
        try {
            const delaElement = this.delaContainer?.nativeElement?.querySelector('deltek-assistant') as any;

            if (delaElement && typeof delaElement.toggleExpand === 'function') {
                delaElement.toggleExpand();
                $log.info('[Dela Assistant] Chat opened programmatically');
            }
        } catch (error) {
            $log.error('[Dela Assistant] Error opening Dela chat:', error);
        }
    }

    /**
     * Send context to Dela programmatically
     * This allows other TIP components to provide context to Dela
     */
    public sendContextToDela(context: string): void {
        try {
            const delaElement = this.delaContainer?.nativeElement?.querySelector('deltek-assistant') as any;

            if (delaElement) {
                // Set the guidance attribute to provide context
                delaElement.setAttribute('guidance', context);
                $log.info('[Dela Assistant] Context sent to Dela:', context);
            }
        } catch (error) {
            $log.error('[Dela Assistant] Error sending context to Dela:', error);
        }
    }

    ngOnDestroy(): void {
        // Clean up
        if ((window as any).tipAuthToken) {
            delete (window as any).tipAuthToken;
        }
        if ((window as any).tipUserContext) {
            delete (window as any).tipUserContext;
        }

        $log.info('[Dela Assistant] Component destroyed and cleaned up');
    }
}
