package com.tiptech.dela.service;

import com.tiptech.dela.model.DelaUserContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ai.document.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * DelaPermissionFilterService - TIP Permission-Aware Filtering
 *
 * Filters search results based on TIP's security model:
 * - businessUnit (primary permission boundary)
 * - deptNumber (department-level access)
 * - dm_status (only Released 'R' or Approved 'A' documents)
 * - menuAccessMap (feature-level access control)
 *
 * Implements PBI 2491392: Permission-Aware Search Service
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaPermissionFilterService {

    private static final Logger logger = LogManager.getLogger(DelaPermissionFilterService.class);

    private boolean permissionCheckEnabled = true;
    private boolean auditEnabled = true;

    /**
     * Filter documents based on user permissions
     *
     * @param documents Documents to filter
     * @param userContext User's TIP security context
     * @return Filtered list of authorized documents
     */
    public List<Document> filterDocuments(List<Document> documents, DelaUserContext userContext) {
        if (documents == null || documents.isEmpty()) {
            return new ArrayList<>();
        }

        if (!permissionCheckEnabled) {
            logger.warn("Permission checking is DISABLED - returning all documents");
            return documents;
        }

        if (userContext == null) {
            logger.error("UserContext is null - denying access to all documents");
            return new ArrayList<>();
        }

        List<Document> authorizedDocuments = new ArrayList<>();
        int deniedCount = 0;

        for (Document document : documents) {
            if (hasAccess(document, userContext)) {
                authorizedDocuments.add(document);
            } else {
                deniedCount++;
                if (auditEnabled) {
                    auditAccessDenied(document, userContext);
                }
            }
        }

        logger.info("Permission filter: {} authorized, {} denied for user: {}",
            authorizedDocuments.size(), deniedCount, userContext.getLoginId());

        return authorizedDocuments;
    }

    /**
     * Filters SearchResult list using the same 3-rule permission model.
     * Overload for the active RAG pipeline which uses SearchResult (not Spring AI Document).
     */
    public List<com.tiptech.dela.dto.SearchResult> filterSearchResults(
            List<com.tiptech.dela.dto.SearchResult> results, DelaUserContext userContext) {

        if (results == null || results.isEmpty()) return new ArrayList<>();

        if (!permissionCheckEnabled) {
            logger.warn("Permission checking is DISABLED - returning all results");
            return results;
        }

        if (userContext == null) {
            logger.error("UserContext is null - denying access to all results");
            return new ArrayList<>();
        }

        List<com.tiptech.dela.dto.SearchResult> authorized = new ArrayList<>();
        int deniedCount = 0;

        for (com.tiptech.dela.dto.SearchResult result : results) {

            // Rule 1: Business Unit must match
            if (result.getBusinessUnit() == null
                    || !result.getBusinessUnit().equals(userContext.getBusinessUnit())) {
                logger.debug("Access denied: businessUnit mismatch for DMSN: {}", result.getDmsn());
                deniedCount++;
                continue;
            }

            // Rule 2: Department filter (deptResp always null in this deployment — always passes)
            String userDeptResp = userContext.getDeptResp();
            if (userDeptResp != null && !userDeptResp.isEmpty()) {
                String docDeptNumber = result.getDeptNumber();
                if (docDeptNumber != null && !docDeptNumber.isEmpty()
                        && !docDeptNumber.equals(userDeptResp)) {
                    logger.debug("Access denied: deptNumber mismatch for DMSN: {}", result.getDmsn());
                    deniedCount++;
                    continue;
                }
            }

            // Rule 3: Document status must be Released ('R') or Approved ('A')
            String dmStatus = result.getDmStatus();
            if (dmStatus == null || (!dmStatus.equals("R") && !dmStatus.equals("A"))) {
                logger.debug("Access denied: invalid dm_status '{}' for DMSN: {}", dmStatus, result.getDmsn());
                deniedCount++;
                continue;
            }

            authorized.add(result);
        }

        logger.info("Permission filter: {} authorized, {} denied for user: {}",
            authorized.size(), deniedCount, userContext.getLoginId());

        return authorized;
    }

    /**
     * Check if user has access to a specific document
     */
    private boolean hasAccess(Document document, DelaUserContext userContext) {
        Map<String, Object> metadata = document.getMetadata();

        // Rule 1: Business Unit must match exactly
        String docBusinessUnit = (String) metadata.get("businessUnit");
        if (docBusinessUnit == null || !docBusinessUnit.equals(userContext.getBusinessUnit())) {
            logger.debug("Access denied: businessUnit mismatch for DMSN: {}",
                metadata.get("dmsn"));
            return false;
        }

        // Rule 2: Department filter (if applicable)
        String docDeptNumber = (String) metadata.get("deptNumber");
        String userDeptResp = userContext.getDeptResp();

        if (userDeptResp != null && !userDeptResp.isEmpty()) {
            // If user has department restriction, document must either:
            // - Match the department, OR
            // - Have no department restriction (global doc)
            if (docDeptNumber != null && !docDeptNumber.isEmpty()
                && !docDeptNumber.equals(userDeptResp)) {
                logger.debug("Access denied: deptNumber mismatch for DMSN: {}",
                    metadata.get("dmsn"));
                return false;
            }
        }

        // Rule 3: Document status must be Released or Approved
        String dmStatus = (String) metadata.get("dm_status");
        if (dmStatus == null || (!dmStatus.equals("R") && !dmStatus.equals("A"))) {
            logger.debug("Access denied: invalid dm_status '{}' for DMSN: {}",
                dmStatus, metadata.get("dmsn"));
            return false;
        }

        // Rule 4: Check menu access (optional - can be extended)
        // Map<String, Object> menuAccessMap = userContext.getMenuAccessMap();
        // if (menuAccessMap != null) {
        //     // Add custom menu access checks here
        // }

        return true;
    }

    /**
     * Audit access denial
     */
    private void auditAccessDenied(Document document, DelaUserContext userContext) {
        Map<String, Object> metadata = document.getMetadata();
        logger.warn("Access denied - User: {}, BusinessUnit: {}, DMSN: {}, DocBusinessUnit: {}",
            userContext.getLoginId(),
            userContext.getBusinessUnit(),
            metadata.get("dmsn"),
            metadata.get("businessUnit"));
    }

    /**
     * Validate if user has Dela access at all
     */
    public boolean hasDelaAccess(DelaUserContext userContext) {
        if (userContext == null) {
            return false;
        }

        // Check if user has menu access to Dela
        // This can be extended based on TIP's menuAccessMap structure
        return userContext.hasDelaAccess();
    }

    // Setters for Spring XML configuration

    public void setPermissionCheckEnabled(boolean enabled) {
        this.permissionCheckEnabled = enabled;
        logger.info("Permission checking {}", enabled ? "ENABLED" : "DISABLED");
    }

    public void setAuditEnabled(boolean enabled) {
        this.auditEnabled = enabled;
        logger.info("Permission audit logging {}", enabled ? "ENABLED" : "DISABLED");
    }
}
