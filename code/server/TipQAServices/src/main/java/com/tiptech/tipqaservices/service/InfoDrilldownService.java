// LINT_TAG DDC90794B25E147B4380EABB83485B56F1EA33BDAAEAF645C51DC1BAFFCEE545
package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.ModelNumberDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.dto.FindFormModelNumberRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.LoginIdModelNumberRelDTO;
import com.tiptech.tipqaservices.dto.ModelNumberInfoResponseDTO;
import com.tiptech.tipqaservices.dto.InfoDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.InforDrilldownResponseDTO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormResponseListDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPROVAL_GROUP_LOGIN_REL;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.domain.GDepartments;

/**
 *
 * @author rjw
 */
@Service(value = "InfoDrilldownService")
@Scope("singleton")
public class InfoDrilldownService {
 
    @Autowired
    private FindPersonOrApprGrpDAO findpersonOrApprGrpDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private SupplierDAO supplierDAO;
    
    @Autowired
    private GCommCodeDAO gCommCodeDAO;
    
    @Autowired
    private CustomerDAO customerDAO;
    
    @Autowired
    private GManufacturerDAO gManufacturerDAO;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired 
    private GVendorSitesDAO gVenderSitesDAO;
    
    @Autowired
    private SpcDAO spcDAO;
    
    @Autowired
    private TmPersonnelDAO tmPersonnelDAO;
    
    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private ModelNumberDAO modelNumberDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private UserService userService;
    
    final static Logger logger = LogManager.getLogger(InfoDrilldownService.class);
 
    public InforDrilldownResponseDTO getInfoDrilldown(InfoDrilldownRequestDTO request) throws Exception {
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        InforDrilldownResponseDTO response = new InforDrilldownResponseDTO();
        switch(request.getDrilldownType()) {
            case ASSIGNTO:
                response.setItems(getAssignToInfo(request, buList));
                break;
            case BUYER:
                response.setItems(getBuyerInfo(request));
                break;
            case PLANNER:
                response.setItems(getPlannerInfo(request));
                break;
            case SUPERVISOR:
                response.setItems(getSupervisorInfo(request));
                break;
//            case ITEMMASTER:
//                break;  
            case PARTNUMBER:
                response.setItems(getPartNumberInfo(request));
                break;
            case WORKORDER:
                response.setItems(getWorkOrderInfo(request));
                break;
            case SPCCRITERIA:
                response.setItems(getSpcCriteriaInfo(request));
                break;
            case SUPPLIER:
                response.setItems(getSupplierInfo(request));
                break;
            case COMMODITY:
                response.setItems(getCommodityInfo(request));
                break;
            case CUSTOMER:
                response.setItems(getCustomerInfo(request));
                break;
            case MANUFACTURER:
                response.setItems(getManufacturerInfo(request));
                break;
            case DEPARTMENT:
                response.setItems(getDepartmentInfo(buList, request));
                break;
            default:  
                String err = "Unsupported Drilldown Type was passed into getInfoDrilldown() : Type = " + request.getDrilldownType().toString();
                logger.error(err);
                throw new Exception(err);
        }

        return response;            
    }
    
    private Map<String, String> getAssignToInfo(InfoDrilldownRequestDTO request, List<String> businessUnitList) {
        Map<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();
        req.setBusinessUnit(request.getBusinessUnit());
        
        if (request.getDrilldownValue().equals(request.getDrilldownValue().toLowerCase())) {
            req.setLoginId(request.getDrilldownValue());

            Map<String, String> info = getLoginAndResponse(req);
            Set<String> keys = info.keySet();
            keys.forEach((k) -> {
                response.put(k, info.get(k));
            });        
            
//            Object[] temp = findpersonOrApprGrpDAO.getDrilldownForLogin(req);            
//            if (temp == null) {
//                response.put("RECORD_NOT_FOUND", "");
//            } else {
//                response.put("LOGIN_ID", (String) temp[0]);
//                response.put("LOGIN_NAME", (String) temp[1] + " " + (String) temp[2]);
//                response.put("EMAIL", (String) temp[3]);
//                response.put("INSPECTION_STAMP", (String) temp[4]);
//                response.put("BUYER", (String) temp[5]);
//                response.put("PLANNER", (String) temp[6]);
//                response.put("PHONE_NUMBER", (String) temp[7]);
//                response.put("PHONE_EXTENSION", (String) temp[8]);
//                response.put("WORK_SHIFT", (String) temp[9]);
//                response.put("SUPERVISOR", (String) temp[10]);
//                response.put("DEPARTMENT", (String) temp[11]);
//            }
        } else {
            req.setApprGrp(request.getDrilldownValue());
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, req.getApprGrp());
            
            if ( gApprGroups == null ) {
                response.put("RECORD_NOT_FOUND", "");
            } else {
                response.put("APPROVAL_GROUP", gApprGroups.getApprovalGroup());
                response.put("DESCRIPTION", gApprGroups.getGroupName());
                response.put(String.valueOf(response.size()), ""); // key needs to be unique, will not be translated on client side so shows up as blank
                List<ApprovalGroupToLoginDTO> approvalGroupToLogins;
                
                for (APPROVAL_GROUP_LOGIN_REL module : APPROVAL_GROUP_LOGIN_REL.values()) {
                    String concatLogInIdFirstNameAndLastName = "";
                    approvalGroupToLogins = findpersonOrApprGrpDAO.getApprovalGroupToLogins(null, gApprGroups.getApprovalGroup(), module.getValue(), req.getBusinessUnit(), false, true);
                    if (Objects.nonNull(approvalGroupToLogins)) {
                        for (ApprovalGroupToLoginDTO dto : approvalGroupToLogins) {
                            String temp =  dto.getLoginId().concat(" - ").concat(dto.getFirstName().concat(" ").concat(dto.getLastName()));
                            if (concatLogInIdFirstNameAndLastName.equals("")) {
                                concatLogInIdFirstNameAndLastName += temp;
                            } else {
                                concatLogInIdFirstNameAndLastName = concatLogInIdFirstNameAndLastName + "<br>" + temp;
                            }
                        }
                    }
                    response.put(module.getValue() + "_EMAIL", concatLogInIdFirstNameAndLastName);
                    
                }                
            }
        }
        
        return response;
    }
    
    private Map<String, String> getBuyerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setBuyer(request.getDrilldownValue());
        response.put("PART_BUYER", request.getDrilldownValue());
        
        Map<String, String> info = getLoginAndResponse(req);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }

    private Map<String, String> getPlannerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setPlanner(request.getDrilldownValue());
        response.put("PART_PLANNER", request.getDrilldownValue());

        Map<String, String> info = getLoginAndResponse(req);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }
    
    private Map<String, String> getSupervisorInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        //login id
        if(!isNullorEmpty(request.getDrilldownValue())) {
            FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

            req.setBusinessUnit(request.getBusinessUnit());
            req.setLoginId(request.getDrilldownValue());
            response.put("WORK_SUPERVISOR", request.getDrilldownValue());

            Map<String, String> info = getLoginAndResponse(req);
            Set<String> keys = info.keySet();
            keys.forEach((k) -> {
                response.put(k, info.get(k));
            });      
        } else if(!isNullorEmpty(request.getDrilldownValue2())) {
           //personal id 
           response.put("PERSONNEL_ID", request.getDrilldownValue2());
           Map<String, String> info = getPersonalAndResponse(request.getDrilldownValue2(),request.getBusinessUnit());
            Set<String> keys = info.keySet();
            keys.forEach((k) -> {
                response.put(k, info.get(k));
            }); 
        }
                
        return response;
    }
    
    private Map<String, String> getPersonalAndResponse(String personalId, String businessUnit) {
        Map<String,String> response = new LinkedHashMap();
        List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);
        PersonnelIdFindFormResponseListDTO tempList = tmPersonnelDAO.getTmPersonnelRecordList(
                buList, "A", null, personalId, null, null, null, null, null, null, null, null, null);
        if(tempList.getPersonnelIdList().size() == 0){
            response.put("RECORD_NOT_FOUND", "");
        } else {
        PersonnelIdResponseDTO temp = tempList.getPersonnelIdList().get(0);
            if (temp == null) {
                response.put("RECORD_NOT_FOUND", "");
            } else {
                response.put("LOGIN_ID", temp.getLoginId());
                response.put("LOGIN_ID_ALIAS", temp.getLoginIdAlias());
                response.put("NAME", temp.getFirstname() + " " + temp.getLastname());
                response.put("PHONE_NUMBER", temp.getPhone());
                response.put("DEPARTMENT", temp.getDeptNum());
                response.put("EMAIL_ADDRESS", temp.getEmail());
                response.put("WORK_SHIFT", temp.getWorkShift());
            }
        }
        return response;
    }
    
    private Map<String, String> getLoginAndResponse(FindAssigneeRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        Object[] temp = findpersonOrApprGrpDAO.getDrilldownForLogin(request);
            
        if (temp == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("LOGIN_ID", (String) temp[0]);
            response.put("LOGIN_ID_ALIAS", (String) temp[11]);
            response.put("LOGIN_NAME", (String) temp[1] + " " + (String) temp[2]);
            response.put("DEPARTMENT", (String) temp[9]);
            response.put("PHONE_NUMBER", (String) temp[5]);
            response.put("PHONE_EXTENSION", (String) temp[6]);
            response.put("TITLE", (String) temp[10]);
            response.put("WORK_SHIFT", (String) temp[7]);
            response.put("SUPERVISOR", (String) temp[8]);
            response.put("EMAIL", (String) temp[3]);
            response.put("INSPECTION_STAMP", (String) temp[4]);
            List<AcIdAssociation> associationList = accessControlDAO.getLoginAssociations((String) temp[0]);
            StringBuilder buyers = new StringBuilder();
            StringBuilder planners = new StringBuilder();
            for (AcIdAssociation acIdAssoc : associationList) {
                if (acIdAssoc.getAssociationType().equals("BUYER")) {
                    if (buyers.length() == 0) {
                        buyers.append(acIdAssoc.getAssociation());
                    } else {
                        buyers.append(", ");
                        buyers.append(acIdAssoc.getAssociation());
                    }
                } else if (acIdAssoc.getAssociationType().equals("PLANNER")) {
                    if (planners.length() == 0) {
                        planners.append(acIdAssoc.getAssociation());
                    } else {
                        planners.append(", ");
                        planners.append(acIdAssoc.getAssociation());
                    }
                }
            }
            response.put("BUYER", buyers.toString());
            response.put("PLANNER", planners.toString());
        }
        return response;
    }   
    
     private Map<String, String> getPartNumberInfo(InfoDrilldownRequestDTO request) {
         Map<String,String> response = new LinkedHashMap();
         List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
         GItemMaster item = itemDAO.getItemMaster(request.getDrilldownValue(), buList);
         if (item == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("PART_NUMBER", item.getPartNumber());
            response.put("PART_REVISION", item.getPartRevision());
            response.put("PART_CRITICALITY", item.getPartCriticalityCode());
            response.put("COMMODITY_CODE", item.getCommRefNum());
            response.put("ITEM_CLASS_CODE", item.getClassCode());
            response.put("DESIGN_AUTHORITY", item.getDesignAuthority());
            response.put("PART_GROUP", item.getPartGroup());
            response.put("INVENTORY_CODE", item.getInvCode());
            response.put("PART_STANDARD_COST", item.getPartStdCost() != null ?  "$" + item.getPartStdCost().toString() : "");
            response.put("CONFIGURATION_RECORD_REQUIRED", item.getConfigurationRequired());
            response.put("SOFTWARE_REQUIRED", item.getSoftwareRequired());
            response.put("LINE_REPLACEABLE_UNIT", item.getLineReplaceableUnit());
            response.put("CUSTOMER_REPORTABLE", item.getCustomerReportable());
            response.put("PROPRIETARY", item.getProprietary());
            response.put("SOFTWARE_TYPE", item.getSoftwareType());
            response.put("TRACE_BY_SERIAL_NUMBER", item.getTraceBySerialNumber());
            response.put("TRACE_BY_LOT_CODE", item.getTraceByLotCode());
            response.put("TRACE_BY_SHELF_LIFE", item.getTraceByShelfLife());
            response.put("ITEM_TYPE", item.getItemType());
         }
         return response;
     }
     
    private Map<String, String> getWorkOrderInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getDrilldownValue(), buList);
        if(workOrder == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("WORK_ORDER", workOrder.getWorkOrder());
            response.put("PART_NUMBER", workOrder.getPartNumber());
            response.put("PART_REVISION", workOrder.getPartRevision());
            response.put("ORDER_QTY", workOrder.getOrderQty() != null ? workOrder.getOrderQty().toString() : null);
            response.put("ROUTE_CODE", workOrder.getRouteType());
            response.put("AUDIT_TRAIL_REVISION", workOrder.getAuditTrailRevision() != null ? workOrder.getAuditTrailRevision().toString() : null);
            response.put("PLANNER", workOrder.getPlanner());
            response.put("WORK_ORDER_TYPE", workOrder.getWorkOrderType());
            response.put("DATE_ADDED_TO_SYSTEM", workOrder.getAdddate() != null ? workOrder.getAdddate().toString() : null);
            response.put("DATE_RELEASED", workOrder.getConfigEffDate() != null ? workOrder.getConfigEffDate().toString() : null);
            response.put("DATE_SCHEDULED", workOrder.getSchCompleteDate() != null ? workOrder.getSchCompleteDate().toString() : null);
            // WO_ROUTING_TEMPLATE_REV column removed - Task 2506375
            // response.put("WORK_ORDER_TEMPLATE_REVISION", workOrder.getWoRoutingTemplateRev() != null ? workOrder.getWoRoutingTemplateRev().toString() : null);
            response.put("ROUTING_FROM_HOST", workOrder.getRoutingFromHost());
            response.put("ROUTING_HEADER_REVISION", workOrder.getAuditTrailRevision() != null ? workOrder.getAuditTrailRevision().toString() : null);
            response.put("ROUTING_REVISED_BY", workOrder.getWhoModifiedRouting());
            response.put("DATE_ROUTING_REVISED", workOrder.getDateModifiedRouting() != null ? workOrder.getDateModifiedRouting().toString() : null);
            response.put("WORK_ORDER_PRIORITY", workOrder.getWoPriority() != null ? workOrder.getWoPriority().toString() : "");
            response.put("WORK_ORDER_OFFSET", workOrder.getWoOffset() != null ? workOrder.getWoOffset().toString() : "");
            response.put("WORK_ORDER_TYPE", workOrder.getWorkOrderType());
            response.put("WORK_ORDER_STATUS", workOrder.getWorkOrderStatus());
            response.put("BUSINESS_UNIT", workOrder.getBusinessUnit());
        }
        return response;
    }
    
    private Map<String, String> getSpcCriteriaInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        SpcCriteriaDTO criteria = new SpcCriteriaDTO();
        if("COM".equals(request.getDrilldownValue())){
            SpcCommCrit comCriteria = spcDAO.getComCriteria(request.getBusinessUnit(), request.getDrilldownSn());
            BeanUtils.copyProperties(comCriteria, criteria);
        } else {
            SpcCriteria specCriteria = spcDAO.getCriteria(request.getBusinessUnit(), request.getDrilldownSn()); 
            BeanUtils.copyProperties(specCriteria, criteria);
        }
        if(criteria == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("CRITERIA_SN", String.valueOf(criteria.getCritSn()));
            response.put("PART_NUMBER", criteria.getPartNumber());
            response.put("PART_REVISION", criteria.getPartRevision());
            response.put("OPERATION_CODE", criteria.getOperationCode());
            response.put("CRITERIA", criteria.getCritCode());
            response.put("CRITERIA_DESCRIPTION", criteria.getCritDesc());
            response.put("CRITERIA_REVISION", String.valueOf(criteria.getCritRev()));
            response.put("AQL", criteria.getAql() != null ? String.valueOf(criteria.getAql()) : "");
            response.put("DATE_REVISED", String.valueOf(criteria.getCritDate()));
            response.put("LOGIN_ID", criteria.getWhoModified());
            response.put("SAMPLE_SIZE", criteria.getSampleSize() != null ? String.valueOf(criteria.getSampleSize()) : "");
            response.put("MINIMUM", criteria.getSpecMin() != null ? String.valueOf(criteria.getSpecMin()) : "");
            response.put("TARGET", criteria.getTarget()!= null ? String.valueOf(criteria.getTarget()) : "");
            response.put("MAXIMUM", criteria.getSpecMax()!= null ? String.valueOf(criteria.getSpecMax()) : "");
            response.put("UNIT_OF_MEASURE", criteria.getUnits2()!= null ? String.valueOf(criteria.getUnits2()) : "");
            response.put("X_BAR_LOWER", criteria.getXucl()!= null ? String.valueOf(criteria.getXucl()) : "");
            response.put("X_BAR_UPPER", criteria.getXlcl()!= null ? String.valueOf(criteria.getXlcl()) : "");
            response.put("RANGE_LOWER", criteria.getRlcl()!= null ? String.valueOf(criteria.getRlcl()) : "");
            response.put("RANGE_UPPER", criteria.getRucl()!= null ? String.valueOf(criteria.getRucl()) : "");
            response.put("CHART_UCL_LCL", criteria.getChartLimitStyle());
            response.put("CHART_TYPE", criteria.getChartType());
            response.put("CHART_SUBTYPE", criteria.getChartSubtype());
            response.put("ATTACHMENT", criteria.getAttachmentGrp() == 0 ? "" : String.valueOf(criteria.getAttachmentGrp()));
            response.put("MODULE_LINK", criteria.getModLinkFrom());
            response.put("BUSINESS_UNIT", criteria.getBusinessUnit());
        }
        return response;
    }
    
    private Map<String, String> getSupplierInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        GVendor supplier = supplierDAO.getSupplier(request.getDrilldownValue(), request.getBusinessUnit(), userService.getParentBusinessUnit(request.getBusinessUnit()));
        if (supplier == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            if(isNullorEmpty(request.getDrilldownValue2())) {
                response.put("SUPPLIER_NUMBER", supplier.getVNumber());
                response.put("SUPPLIER_NAME", supplier.getVName());
                response.put("APPLIES_TO_FRACAS", supplier.getAppliesToFracas());
                response.put("PARENT_SUPPLIER_NUMBER", supplier.getParentVNumber());
                response.put("ISSUING_AGENCY_CODE", supplier.getIssuingAgencyCode());
                response.put("ENTERPRISE_IDENTIFIER", supplier.getEnterpriseIdentifier());
                response.put("FROM_HOST", supplier.getFromHost());
                response.put("HOST_MRP_TYPE", supplier.getHostMrpType());
                response.put("HOST_ORGANIZATION", supplier.getHostOrganization());
                response.put("ASSET_MANUFACTURER", supplier.getToolMfgOnly());
                response.put("SUBTIER_TYPE", supplier.getSubtierType());
                response.put("BUSINESS_UNIT", supplier.getBusinessUnit());
            } else {
                GVendorSites venderSites = gVenderSitesDAO.getVendorDetails(supplier.getBusinessUnit(), request.getDrilldownValue2(), request.getDrilldownValue());
                if(venderSites == null) {
                    response.put("RECORD_NOT_FOUND", "");
                } else {
                    response.put("SUPPLIER_NUMBER", supplier.getVNumber());
                    response.put("SUPPLIER_NAME", supplier.getVName());
                    response.put("ADDRESS", venderSites.getAdd1());
                    response.put("PHONE_NUMBER", venderSites.getPhone());
                    response.put("FAX_NUMBER", venderSites.getFax());
                    response.put("PURCHASING_CONTACT", venderSites.getContact1());
                    response.put("PURCHASING_CONTACT_PHONE", venderSites.getContact1Phone());
                    response.put("PURCHASING_CONTACT_EMAIL", venderSites.getContact1Email());
                    response.put("QUALITY_CONTACT", venderSites.getDefaultInternalContact1());
                }
            }
        }
        return response;
    }

    private Map<String, String> getCommodityInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GCommCode> commodityCodeList = gCommCodeDAO.getCommodityCodeList(request.getDrilldownValue(), null, buList);
        if(commodityCodeList.size() == 0) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            GCommCode commodityCode = commodityCodeList.get(0);
            response.put("COMMODITY_CODE", commodityCode.getCommRefNum());
            response.put("DESCRIPTION", commodityCode.getCommDesc());
            response.put("OPPORTUNITY_COUNT", new Long(commodityCode.getOpportunityCount()).toString());
            response.put("BUSINESS_UNIT", commodityCode.getBusinessUnit());
        }
        return response;
    }

    private Map<String, String> getDepartmentInfo(List<String> businessUnits, InfoDrilldownRequestDTO request){
        Map<String,String> response = new LinkedHashMap();
        GDepartments gDepartment = accessControlDAO.getDepartmentByDepartmentNumber(request.getDrilldownValue(), businessUnits);

        if (gDepartment == null) {
            response.put("RECORD_NOT_FOUND", "");
        }else{
            response.put("DEPARTMENT_NUMBER", gDepartment.getDeptNumber());
            response.put("DEPARTMENT_CODE", gDepartment.getDeptCode());
            response.put("DEPARTMENT_NAME", gDepartment.getDeptName());
        }
        return response;
    }
    
    private Map<String, String> getCustomerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        CustomerMasterQueryRequestDTO req = new CustomerMasterQueryRequestDTO();
        req.setCustomerNumber(request.getDrilldownValue());
        req.setRStatus("A");
        List<GCustomer> customerList = customerDAO.getCustomerInfo(req, buList);
        if(customerList.size() == 0) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            GCustomer customer = customerList.get(0);
            response.put("CUSTOMER_NUMBER", customer.getCustomerNumber());
            response.put("CUSTOMER_NAME", customer.getCustomerName());
            response.put("HOST_CUSTOMER_ID", customer.getHostCustomerId());
            response.put("APPLIES_TO_FRACAS", customer.getAppliesToFracas());
            response.put("DATE_LAST_LOGIN", !isNull(customer.getDateLastLogin()) ? customer.getDateLastLogin().toString() : "");
            response.put("ISSUING_AGENCY_CODE", customer.getIssuingAgencyCode());
            response.put("ENTERPRISE_IDENTIFIER", customer.getEnterpriseIdentifier());
            response.put("HOST_MRP_TYPE", customer.getHostMrpType());
            response.put("HOST_ORGANIZATION", customer.getHostOrganization());
            response.put("HOST_LAST_IMPORT_DATE", !isNull(customer.getHostLastImportDate()) ? customer.getHostLastImportDate().toString() : "");
            response.put("BUSINESS_UNIT", customer.getBusinessUnit());
        }
        return response;
    }

    private Map<String, String> getManufacturerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        FindFormManufacturerRequestDTO req = new FindFormManufacturerRequestDTO();
        req.setManufacturer(request.getDrilldownValue());
        req.setrStatus("A");
        List<GManufacturer> manufacturerList = gManufacturerDAO.getManufacturerList(buList, req);
        if(manufacturerList.size() == 0) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            GManufacturer manufacturer = manufacturerList.get(0);
            response.put("MANUFACTURER", manufacturer.getManufacturer());
            response.put("DESCRIPTION", manufacturer.getManufacturerDesc());
            response.put("ADDRESS_1", manufacturer.getAdd1());
            response.put("ADDRESS_2", manufacturer.getAdd2());
            response.put("ADDRESS_3", manufacturer.getAdd3());
            response.put("ADDRESS_4", manufacturer.getAdd4());
            response.put("ADDRESS_5", manufacturer.getAdd5());
            response.put("ADDRESS_6", manufacturer.getAdd6());
            response.put("CITY", manufacturer.getCity());
            response.put("STATE", manufacturer.getState());
            response.put("ZIP_CODE", manufacturer.getZip());
            response.put("PROVINCE", manufacturer.getProvince());
            response.put("COUNTY", manufacturer.getCounty());
            response.put("COUNTRY", manufacturer.getCountry());
            response.put("PHONE_NUMBER", manufacturer.getPhone());
            response.put("FAX_NUMBER", manufacturer.getFax());
            response.put("WWW", manufacturer.getWww());
            response.put("ISSUING_AGENCY_CODE", manufacturer.getIssuingAgencyCode());
            response.put("ENTERPRISE_IDENTIFIER", manufacturer.getEnterpriseIdentifier());
            response.put("BUSINESS_UNIT", manufacturer.getBusinessUnit());
        }
        return response;
    }

    public ModelNumberInfoResponseDTO getModelNumberInfo(FindFormModelNumberRequestDTO request) {
        ModelNumberInfoResponseDTO response = new ModelNumberInfoResponseDTO();
        GModelNumber modelNumber = modelNumberDAO.getModelNumber(request.getModelNumber(), request.getBusinessUnit());
        if (modelNumber == null) {
            response.setMessage("RECORD_NOT_FOUND");
            return response;
        }
        response.setModelNumber(modelNumber.getModelNumber());
        response.setModelDesc(modelNumber.getModelDesc());
        List<GModelToLoginidRel> modelToLoginIdList = modelNumberDAO.getLoginIdRelatedToModelNumber(request.getModelNumber(), request.getBusinessUnit());
        List<String> loginIds = new ArrayList<>();
        for (GModelToLoginidRel item : modelToLoginIdList) {
            loginIds.add(item.getLoginid());
        }
        List<AcIds> acIdsList = acIdsDAO.getAcIdsList(loginIds);
        List<LoginIdModelNumberRelDTO> loginIdList = new ArrayList<>();
        for (AcIds item : acIdsList) {
            LoginIdModelNumberRelDTO loginIdInfo = new LoginIdModelNumberRelDTO();
            PropertyHelper.copyProperties(item, loginIdInfo);
            loginIdList.add(loginIdInfo);
        }
        response.setLoginIdList(loginIdList);
        return response;
    }
}
