/**
 * Interface representing an editor template
 */
export interface EditorTemplate {
    /** Unique identifier for the template */
    id: string;
    
    /** User-friendly name for the template */
    name: string;
    
    /** HTML content of the template */
    content: string;
    
    /** Category for organization/filtering */
    category?: string;
    
    /** Optional description of the template */
    description?: string;
    
    /** Date the template was created (ISO string) */
    createdDate?: string;
    
    /** User who created the template */
    createdBy?: string;
    
    /** Date the template was last modified (ISO string) */
    lastModifiedDate?: string;
    
    /** User who last modified the template */
    lastModifiedBy?: string;
    
    /** Tags for searching and categorization */
    tags?: string[];
    
    /** Whether this is a system template (can't be modified/deleted) */
    isSystemTemplate?: boolean;
    
    /** Access permissions - 'public', 'private', or 'shared' */
    accessType?: TemplateAccessType;
    
    /** List of user IDs who can access this template if accessType is 'shared' */
    sharedWith?: string[];
    
    /** Module this template is associated with */
    module?: string;
    
    /** Version of the template */
    version?: number;
}

/**
 * Enum representing access types for templates
 */
export enum TemplateAccessType {
    /** Available to all users */
    PUBLIC = 'public',
    
    /** Available only to the creator */
    PRIVATE = 'private',
    
    /** Available to specific users */
    SHARED = 'shared'
}

/**
 * Interface representing template filters for search and listing
 */
export interface TemplateFilter {
    /** Text to search for in name, description, and content */
    searchTerm?: string;
    
    /** Filter by specific category */
    category?: string;
    
    /** Filter by specific tags */
    tags?: string[];
    
    /** Filter by access type */
    accessType?: TemplateAccessType;
    
    /** Filter by creator */
    createdBy?: string;
    
    /** Filter by module */
    module?: string;
    
    /** Filter system vs user-created templates */
    isSystemTemplate?: boolean;
}