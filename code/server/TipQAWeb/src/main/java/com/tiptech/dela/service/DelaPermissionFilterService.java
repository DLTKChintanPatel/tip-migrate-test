package com.tiptech.dela.service;

import com.tiptech.dela.model.DelaUserContext;
import com.tiptech.tipqaservices.service.ExportLicenseService;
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
    // JMW-0002: injected via Spring XML setter
    private ExportLicenseService exportLicenseService;
    // JMW-0005: injected via Spring XML setter — for DmType-aware OBS/VD/supersede filtering (Rule 3)
    private com.tiptech.tipqadatamodel.dao.DMTypeDAO dmTypeDAO;

    public void setDmTypeDAO(com.tiptech.tipqadatamodel.dao.DMTypeDAO dmTypeDAO) {
        this.dmTypeDAO = dmTypeDAO;
        if (dmTypeDAO == null) {
            logger.warn("DELA: dmTypeDAO not injected — OBS/VD/supersede filtering (JMW-0005) will use restrictive defaults");
        }
    }

    // JMW-0003: injected via Spring XML setter — for DM Type SG Relations filtering (Rule 6)
    private com.tiptech.dela.repository.GSecToDmTypeDAO gSecToDmTypeDAO;

    public void setGSecToDmTypeDAO(com.tiptech.dela.repository.GSecToDmTypeDAO gSecToDmTypeDAO) {
        this.gSecToDmTypeDAO = gSecToDmTypeDAO;
        if (gSecToDmTypeDAO == null) {
            logger.warn("DELA: gSecToDmTypeDAO not injected — DM Type SG filtering (JMW-0003) disabled");
        }
    }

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

        // JMW-0005: Bulk-load DmType records for all unique (dmTypeCode|businessUnit) pairs in this result set.
        // Prevents N+1 DB calls in the filter loop. Use '|' separator to avoid key collision with hyphens in codes.
        java.util.Map<String, com.tiptech.tipqadatamodel.domain.DmType> dmTypeCache = new java.util.HashMap<>();
        if (dmTypeDAO != null) {
            for (com.tiptech.dela.dto.SearchResult r : results) {
                if (r.getDmTypeCode() != null) {
                    String key = r.getDmTypeCode() + "|" + r.getBusinessUnit();
                    if (!dmTypeCache.containsKey(key)) {
                        com.tiptech.tipqadatamodel.domain.DmType dt = dmTypeDAO.getDmType(
                            java.util.Collections.singletonList(r.getBusinessUnit()), r.getDmTypeCode());
                        dmTypeCache.put(key, dt);  // dt may be null — null-safe handling in loop below
                    }
                }
            }
            logger.debug("JMW-0005: Loaded {} DmType entries for result set of {} docs", dmTypeCache.size(), results.size());
        }

        // JMW-0003: Bulk-load G_SEC_TO_DM_TYPE rows for user's security groups + allowed BUs.
        // Builds a deny set of "dmTypeCode|BU" keys for rows where the user cannot view:
        //   0003.03: DENY_VIEW_EDIT='T'  → explicit deny relation
        //   0003.02: ALLOW_VIEW != 'T'   → allow relation but view not selected
        // No row in G_SEC_TO_DM_TYPE = allow (permissive default, matches TIP DM module behaviour).
        java.util.Set<String> secGroupDeniedDmTypes = new java.util.HashSet<>();
        java.util.List<String> userSecGroups = userContext.getSecurityGroups();
        if (gSecToDmTypeDAO != null && userSecGroups != null && !userSecGroups.isEmpty()) {
            java.util.List<String> buList = userContext.getAllowedBusinessUnits();
            if (buList == null || buList.isEmpty()) {
                buList = java.util.Collections.singletonList(userContext.getBusinessUnit());
            }
            java.util.List<com.tiptech.tipqadatamodel.domain.GSecToDmType> secToDmTypes =
                gSecToDmTypeDAO.getSecToDmTypeForSecurityGroups(userSecGroups, buList);
            for (com.tiptech.tipqadatamodel.domain.GSecToDmType s : secToDmTypes) {
                if ("T".equals(s.getDenyViewEdit()) || !"T".equals(s.getAllowView())) {
                    secGroupDeniedDmTypes.add(s.getDmTypeCode() + "|" + s.getBusinessUnit());
                }
            }
            logger.debug("JMW-0003: Loaded {} G_SEC_TO_DM_TYPE rows, {} denied DM types for SGs: {}",
                secToDmTypes.size(), secGroupDeniedDmTypes.size(), userSecGroups);
        }

        for (com.tiptech.dela.dto.SearchResult result : results) {

            // Rule 1: Business Unit must match — either exact single-BU match, or within the
            // MBU/CBU allowed list (JMW-0001.08/0001.09: allowQueryLbuCodeMaint="T" users).
            // Bug 2630314 Failed No 1 defensive override: when allowLocalBuQueryFromMbu='F',
            // force single-BU enforcement even if allowedBusinessUnits was over-populated upstream.
            // Also requires the doc's business_unit to be non-null — stale chunks indexed before
            // BU metadata was added would have null and must not silently bypass this rule.
            String docBU = result.getBusinessUnit();
            java.util.List<String> allowedBUs = userContext.getAllowedBusinessUnits();
            if (!userContext.isAllowLocalBuQueryFromMbu()) {
                allowedBUs = java.util.Collections.singletonList(userContext.getBusinessUnit());
            }
            boolean buAllowed;
            if (docBU == null || docBU.isEmpty()) {
                buAllowed = false;
            } else if (allowedBUs != null && !allowedBUs.isEmpty()) {
                buAllowed = allowedBUs.contains(docBU);
            } else {
                buAllowed = docBU.equals(userContext.getBusinessUnit());
            }
            if (!buAllowed) {
                logger.debug("Access denied: businessUnit '{}' not in allowed {} for DMSN: {}",
                        docBU, allowedBUs, result.getDmsn());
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

            // Rule 3: Document status — OBS/VD and superseded filtered by DmType config (JMW-0005)
            // OBS and VD both stored as 'V' by mapDmStatusToSingleChar(); REL='R', WE/WA/WR='A'
            String dmStatus = result.getDmStatus();
            boolean isObsOrVd = "V".equals(dmStatus);
            boolean isSuperseded = "T".equalsIgnoreCase(result.getSuperseded());

            if (isObsOrVd || isSuperseded) {
                com.tiptech.tipqadatamodel.domain.DmType dmType = null;
                if (result.getDmTypeCode() != null) {
                    dmType = dmTypeCache.get(result.getDmTypeCode() + "|" + result.getBusinessUnit());
                }
                if (isObsOrVd) {
                    // Deny if DmType not found or does not allow OBS/VD download
                    boolean obsAllowed = dmType != null && !"P".equalsIgnoreCase(dmType.getAlwViewObsDoc());
                    if (!obsAllowed) {
                        logger.debug("Access denied (JMW-0005): OBS/VD doc dmTypeCode={} DMSN={}", result.getDmTypeCode(), result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                }
                if (isSuperseded) {
                    boolean supersededAllowed = dmType != null && !"P".equalsIgnoreCase(dmType.getAlwViewSupersededDoc());
                    if (!supersededAllowed) {
                        logger.debug("Access denied (JMW-0005): superseded doc dmTypeCode={} DMSN={}", result.getDmTypeCode(), result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                }
            }
            // Reject any unknown status (not REL, WE/WA/WR, OBS, or VD)
            if (!isObsOrVd && !"R".equals(dmStatus) && !"A".equals(dmStatus)) {
                logger.debug("Access denied: unknown dm_status '{}' for DMSN: {}", dmStatus, result.getDmsn());
                deniedCount++;
                continue;
            }

            // Rule 4: Project number access control (JMW-0001.05/0001.06/0001.07)
            // Only enforced when GBusinessUnit.activateProjAccs="T" AND user's projectAccessType is set
            if (userContext.isActivateProjAccs() && userContext.getProjectAccessType() != null
                    && !userContext.getProjectAccessType().isEmpty()) {
                String docProject = result.getProjectCode();
                // inclNullProjects="T": docs with no project assigned always pass (0001.07 analogue)
                if (docProject == null || docProject.isEmpty()) {
                    if (!userContext.isInclNullProjects()) {
                        logger.debug("Access denied: project is null and inclNullProjects=false for DMSN: {}", result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                } else {
                    java.util.List<String> projects = userContext.getAllowedProjects();
                    boolean inList = projects != null && projects.contains(docProject);
                    // "A" = Allow only listed projects; "D" = Deny listed projects
                    boolean projAllowed = "A".equalsIgnoreCase(userContext.getProjectAccessType()) ? inList : !inList;
                    if (!projAllowed) {
                        logger.debug("Access denied: project '{}' blocked by projectAccessType='{}' for DMSN: {}",
                                docProject, userContext.getProjectAccessType(), result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                }
            }

            // Rule 5: Export Control (JMW-0002)
            // ExportLicenseService handles the full 0002.01-0002.05 decision tree internally:
            //   0002.01: if "Proprietary Export Restricted" not activated → returns false → pass
            //   0002.02/03: blank country code + SG param check
            //   0002.04/05: country code mismatch + export license check
            // Documents with no associated Part Numbers (partNumbers == null) always pass.
            String partNumbers = result.getPartNumbers();
            if (exportLicenseService != null) {
                if (partNumbers != null && !partNumbers.isEmpty()) {
                    boolean exportDenied = false;
                    for (String pn : partNumbers.split(",")) {
                        pn = pn.trim();
                        if (!pn.isEmpty() && exportLicenseService.exportRestricted(pn, null, null)) {
                            logger.debug("Access denied (JMW-0002): part '{}' export-restricted for DMSN: {}",
                                    pn, result.getDmsn());
                            exportDenied = true;
                            break;
                        }
                    }
                    if (exportDenied) {
                        deniedCount++;
                        continue;
                    }
                }
            } else if (partNumbers != null && !partNumbers.isEmpty()) {
                // DEF-2: warn so misconfigured deploys don't silently bypass export control
                logger.warn("JMW-0002 BYPASSED: exportLicenseService not wired — part(s) '{}' for DMSN:{} not export-checked",
                        partNumbers, result.getDmsn());
            }

            // Rule 6: DM Type Security Group Relations (JMW-0003)
            // If user's security group has DENY_VIEW_EDIT='T' for this document's DM type, deny access.
            // No row in G_SEC_TO_DM_TYPE = allow (permissive default — no explicit denial configured).
            // Bug 2630314 Failed No 2 defensive change: when the user has at least one explicit deny
            // relation, fail closed on documents whose dmTypeCode is null in the index (stale chunks
            // indexed before JMW-0003 enrichment landed). Without this, a denied user can still see
            // un-enriched docs because the key lookup is skipped.
            if (!secGroupDeniedDmTypes.isEmpty()) {
                if (result.getDmTypeCode() == null) {
                    logger.debug("Access denied (JMW-0003): null dmTypeCode with explicit denies present — DMSN: {}",
                        result.getDmsn());
                    deniedCount++;
                    continue;
                }
                String dmTypeKey = result.getDmTypeCode() + "|" + result.getBusinessUnit();
                if (secGroupDeniedDmTypes.contains(dmTypeKey)) {
                    logger.debug("Access denied (JMW-0003): DM Type '{}' denied by SG for DMSN: {}",
                        result.getDmTypeCode(), result.getDmsn());
                    deniedCount++;
                    continue;
                }
            }

            // Rule 7: Program Code Access Control (JMW-0004)
            // Only active when BU has activateAcByProgCode='T' AND user has program code relations ('A' or 'D').
            // Docs with no program code (programCode == null) are never restricted by this rule.
            if (userContext.isProgramCodeControlEnabled() && result.getProgramCode() != null) {
                String docProgramCode = result.getProgramCode().trim();
                String accessType = userContext.getProgramCodeAccessType();
                java.util.List<String> codeList = userContext.getProgramCodeList();
                if ("D".equals(accessType)) {
                    // Deny mode: exclude if doc's program code is in user's deny list
                    if (codeList != null && codeList.contains(docProgramCode)) {
                        logger.debug("Access denied (JMW-0004 Deny): programCode={} DMSN={}", docProgramCode, result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                } else if ("A".equals(accessType)) {
                    // Allow-only mode: only include if doc's program code is in allow list
                    if (codeList == null || !codeList.contains(docProgramCode)) {
                        logger.debug("Access denied (JMW-0004 Allow-only): programCode={} not in allow list DMSN={}", docProgramCode, result.getDmsn());
                        deniedCount++;
                        continue;
                    }
                }
                // accessType null/empty = not enabled at user level (JMW-0004.01 skip path)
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

    // JMW-0001.03/0001.04: Composite key confirmed 2026-03-26 from AC_MENU_WEB
    // Pattern: moduleType + menuItem + parentMenuId (matches TIP controller convention)
    private static final String DELA_MENU_ITEM_KEY = "ACtsDela331";

    /**
     * JMW-0001.03/0001.04: Returns false if the DELA menu item access = 'N' (No Access).
     * Falls back to allow if the key is absent from the map (handles installs where the
     * menu item has not yet been configured — avoids locking everyone out).
     */
    public boolean hasDelaAccess(DelaUserContext userContext) {
        if (userContext == null) return false;

        java.util.Map<String, com.tiptech.tipqadatamodel.dto.MenuItemDTO> menuMap = userContext.getMenuAccessMap();
        if (menuMap == null || menuMap.isEmpty()) {
            // No menu map loaded — fail open so a missing config doesn't block all users
            logger.warn("DELA hasDelaAccess: menuAccessMap is null/empty for user: {} — defaulting to allow",
                    userContext.getLoginId());
            return true;
        }

        com.tiptech.tipqadatamodel.dto.MenuItemDTO delaMenuItem = menuMap.get(DELA_MENU_ITEM_KEY);
        if (delaMenuItem == null) {
            // DELA menu item not in map — fail open (key may differ on some installs)
            logger.warn("DELA hasDelaAccess: key '{}' not found in menuAccessMap for user: {} — defaulting to allow",
                    DELA_MENU_ITEM_KEY, userContext.getLoginId());
            return true;
        }

        boolean allowed = !"N".equalsIgnoreCase(delaMenuItem.getAccessType());
        if (!allowed) {
            logger.debug("DELA hasDelaAccess: accessType='N' for user: {}", userContext.getLoginId());
        }
        return allowed;
    }

    // Setters for Spring XML configuration

    public void setExportLicenseService(ExportLicenseService exportLicenseService) {
        this.exportLicenseService = exportLicenseService;
    }

    public void setPermissionCheckEnabled(boolean enabled) {
        this.permissionCheckEnabled = enabled;
        logger.info("Permission checking {}", enabled ? "ENABLED" : "DISABLED");
    }

    public void setAuditEnabled(boolean enabled) {
        this.auditEnabled = enabled;
        logger.info("Permission audit logging {}", enabled ? "ENABLED" : "DISABLED");
    }
}
