// LINT_TAG 2D5CB1B52ACA692018F5F19BBD8FA534E91324347018381720BF3F826997A96D
package com.tiptech.tipqaservices.service;
import com.tiptech.tipqaservices.dto.InfoDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.InforDrilldownResponseDTO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPROVAL_GROUP_LOGIN_REL;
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
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private SpcDAO spcDAO;
    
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
                    response.put(module.getValue() + "_EMAIL", "");
                    approvalGroupToLogins = findpersonOrApprGrpDAO.getApprovalGroupToLogins(null, gApprGroups.getApprovalGroup(), module.getValue(), req.getBusinessUnit(), false, true);
                    if (Objects.nonNull(approvalGroupToLogins)) {
                        for (ApprovalGroupToLoginDTO dto : approvalGroupToLogins) {
                            response.put(String.valueOf(response.size()), dto.getLoginId().concat(" - ").concat(dto.getFirstName().concat(" ").concat(dto.getLastName())));
                        }   
                    }   
                    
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
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setLoginId(request.getDrilldownValue());
        response.put("WORK_SUPERVISOR", request.getDrilldownValue());
        
        Map<String, String> info = getLoginAndResponse(req);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }
    
    private Map<String, String> getLoginAndResponse(FindAssigneeRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        Object[] temp = findpersonOrApprGrpDAO.getDrilldownForLogin(request);
            
        if (temp == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("LOGIN_ID", (String) temp[0]);
            response.put("LOGIN_NAME", (String) temp[1] + " " + (String) temp[2]);
            response.put("DEPARTMENT", (String) temp[11]);
            response.put("PHONE_NUMBER", (String) temp[7]);
            response.put("PHONE_EXTENSION", (String) temp[8]);
            response.put("TITLE", (String) temp[12]);
            response.put("WORK_SHIFT", (String) temp[9]);
            response.put("SUPERVISOR", (String) temp[10]);
            response.put("EMAIL", (String) temp[3]);
            response.put("BUYER", (String) temp[5]);
            response.put("PLANNER", (String) temp[6]);
            response.put("INSPECTION_STAMP", (String) temp[4]);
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
            response.put("CONFIGURATION_RECORD_REQUIRED", item.getConfigurationRequired());
            response.put("SOFTWARE_REQUIRED", item.getSoftwareRequired());
            response.put("LINE_REPLACEABLE_UNIT", item.getLineReplaceableUnit());
            response.put("CUSTOMER_REPORTABLE", item.getCustomerReportable());
            response.put("PROPRIETARY", item.getProprietary());
            response.put("SOFTWARE_TYPE", item.getSoftwareType());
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
            response.put("ROUTE_REVISION", workOrder.getRouteRev() != null ? workOrder.getRouteRev().toString() : null);
            response.put("PLANNER", workOrder.getPlanner());
            response.put("WORK_ORDER_TYPE", workOrder.getWorkOrderType());
            response.put("DATE_ADDED_TO_SYSTEM", workOrder.getAdddate() != null ? workOrder.getAdddate().toString() : null);
            response.put("DATE_RELEASED", workOrder.getConfigEffDate() != null ? workOrder.getConfigEffDate().toString() : null);
            response.put("DATE_SCHEDULED", workOrder.getSchCompleteDate() != null ? workOrder.getSchCompleteDate().toString() : null);
            response.put("WORK_ORDER_TEMPLATE_REVISION", workOrder.getWoRoutingTemplateRev() != null ? workOrder.getWoRoutingTemplateRev().toString() : null);
            response.put("ROUTING_FROM_HOST", workOrder.getRoutingFromHost());
            response.put("ROUTING_HEADER_REVISION", workOrder.getRouteRev() != null ? workOrder.getRouteRev().toString() : null);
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
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GVendor supplier = supplierDAO.getSupplier(request.getDrilldownValue(), buList.get(0), buList.size() > 1 ? buList.get(1) : null);
        if (supplier == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("VENDOR_NUMBER", supplier.getVNumber());
            response.put("VENDOR_NAME", supplier.getVName());
            response.put("VENDOR_STATUS", supplier.getVStatus());
            response.put("LAST_RECEIPT", !isNull(supplier.getVLastRec()) ? supplier.getVLastRec().toString() : "");
            response.put("BUS_CODE", supplier.getVBussCode());
            response.put("LABOR_TYPE", supplier.getVLaborType());
            response.put("QUALITY_RATE", supplier.getVQualityRate());
            response.put("DELIVER_RATE", supplier.getVDeliverRate());
            response.put("PRICE_RATE", supplier.getVPriceRate());
            response.put("OTHER_RATE", supplier.getVOtherRate());
            response.put("PERCENT_GOAL", !isNull(supplier.getVPercentGoal()) ? supplier.getVPercentGoal().toString() : "");
            response.put("NUMBER_GOAL", !isNull(supplier.getVNumberGoal()) ? supplier.getVNumberGoal().toString() : "");
            response.put("VENDER_TYPE", supplier.getVType());
            response.put("DOCK_DATE", !isNull(supplier.getDockDate()) ? supplier.getDockDate().toString() : "");
            response.put("MONTHLY RATE", !isNull(supplier.getRatemonth()) ? supplier.getRatemonth().toString() : "");
            response.put("YEARLY RATE", !isNull(supplier.getRateyear()) ? supplier.getRateyear().toString() : "");
            response.put("BUS_TYPE", supplier.getVBussType());
            response.put("ACTIVITY", supplier.getActivity());
            response.put("VENDOR_OVERALL", !isNull(supplier.getVOverall6()) ? supplier.getVOverall6().toString() : "");
            response.put("VENDOR_QUALITY", !isNull(supplier.getVQuality6()) ? supplier.getVQuality6().toString() : "");
            response.put("BUSINESS_UNIT", supplier.getBusinessUnit());
            response.put("SUPPLIER_RATING_CATEGORY", supplier.getSrCategory());
            response.put("PURCHASING_ORDER_YEAR_TO_DATE_AMOUNT", !isNull(supplier.getPoYrToDateAmt()) ? supplier.getPoYrToDateAmt().toString() : "");
            response.put("PAYMENT_YEAR_TO_DATE_AMOUNT", !isNull(supplier.getPymntYrToDateAmt()) ? supplier.getPymntYrToDateAmt().toString() : "");
            response.put("PREVIOUS_YEAR_PURCHASING_ORDER_TOTAL_AMOUNT", !isNull(supplier.getPrevsYrPoTotalAmt()) ? supplier.getPrevsYrPoTotalAmt().toString() : "");
            response.put("SUPPLIER_STATUS", supplier.getSupplierStatus());
            response.put("APPLIES_TO_FRACAS", supplier.getAppliesToFracas());
            response.put("PARENT_VENDOR_NUMBER", supplier.getParentVNumber());
            response.put("ISSUING_AGENCY_CODE", supplier.getIssuingAgencyCode());
            response.put("ENTERPRISE_IDENTIFIER", supplier.getEnterpriseIdentifier());
            response.put("FROM_HOST", supplier.getFromHost());
            response.put("HOST_MRP_TYPE", supplier.getHostMrpType());
            response.put("HOST_ORGANIZATION", supplier.getHostOrganization());
            response.put("HOST_LAST_IMPORT_DATE", !isNull(supplier.getHostLastImportDate()) ? supplier.getHostLastImportDate().toString() : "");
            response.put("DATE_LAST_LOGIN", !isNull(supplier.getDateLastLogin()) ? supplier.getDateLastLogin().toString() : "");
            response.put("TOOL_MANUFACTURER_ONLY", supplier.getToolMfgOnly());
            response.put("SUBTIER_TYPE", supplier.getSubtierType());
        }
        return response;
    }

    private Map<String, String> getCommodityInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        if(request != null) {}
        return response;
    }
    
    private Map<String, String> getCustomerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        if(request != null) {}
        return response;
    }

    private Map<String, String> getManufacturerInfo(InfoDrilldownRequestDTO request) {
        Map<String,String> response = new LinkedHashMap();
        if(request != null) {}
        return response;
    }
}
