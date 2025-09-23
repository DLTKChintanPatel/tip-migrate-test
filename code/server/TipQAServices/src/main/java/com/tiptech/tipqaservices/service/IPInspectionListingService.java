// LINT_TAG 84F66D18D42F420571031A7D339BF4C9AEBC1A49AD9D639D28229948BFACE42F
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.IPInspectionListDTO;
import com.tiptech.tipqaservices.dto.InspectListRequestDTO;
import com.tiptech.tipqaservices.dto.InspectListRequestForPartNumberDTO;
import com.tiptech.tipqaservices.dto.InspectListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;

@Service( value = "IPInspectionListingService" )
@Scope( "singleton" )
public class IPInspectionListingService {
    
    final static Logger logger = LogManager.getLogger( IPInspectionListingService.class );
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private ItemMasterHoldService itemMasterHoldService;
    
    @Autowired
    private ProjectAccess projectAccess;
    
    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private TestInspectListService testInspectListService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    
    public InspectionListingResponseDTO getIPInspectionListingRecords ( String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String[] serials ) throws Exception {
        List<String> availableSerials = null;
        if ( serials == null || serials.length == 0 ) {
            availableSerials = new ArrayList<>();
        } else {
            availableSerials = Arrays.asList( serials );
        }
        List<String> usedSerials = new ArrayList();
        
        if ( operation != null && "".compareTo( operation ) == 0 ) {
            operation = null;
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList( businessUnit );
        List<Object[]> receivingInspectionListings = inspectionDAO.getIPInspectionListingRecords( businessUnits, OrderNum, operation, stepOrder, subStepOrder, ipType, availableSerials );
        List<IPInspectionListDTO> ipList = new ArrayList( receivingInspectionListings.size() );
        for ( Object[] inspection : receivingInspectionListings ) {
            IPInspectionListDTO ipInspectionListDTO = new IPInspectionListDTO();
            ipInspectionListDTO.setSerialNum( (String) inspection[0] );
            ipInspectionListDTO.setIspn( (BigDecimal) inspection[1] );
            ipInspectionListDTO.setIpsnStatus( (String) inspection[2] );
            ipInspectionListDTO.setOperationCode( (String) inspection[3] );
            ipInspectionListDTO.setStepOrder( (BigDecimal) inspection[4] );
            ipInspectionListDTO.setStepOrderSub( (BigDecimal) inspection[5] );
            ipInspectionListDTO.setDateInsp( (Date) inspection[6] );
            ipInspectionListDTO.setStartedBy( (String) inspection[7] );
            ipInspectionListDTO.setDateCompleted( (Date) inspection[8] );
            ipInspectionListDTO.setInspBy( (String) inspection[9] );
            ipInspectionListDTO.setPartNumber( (String) inspection[10] );
            ipInspectionListDTO.setPartDesc( (String) inspection[11] );
            ipList.add( ipInspectionListDTO );
            
            usedSerials.add( (String) inspection[0] );  //Collect serials from inspections. 
        }
        
        availableSerials.removeAll( usedSerials );  //Remove all serial numbers used in inspections. 
        InspectionListingResponseDTO response = new InspectionListingResponseDTO();
        String partNumber = workOrderDAO.getGWorkOrder( OrderNum, businessUnit ).getPartNumber();
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = testInspectListService.createItemMasterHoldRequest( partNumber, ItemMasterHoldCheck.COMPLETEIPINSPECTION, businessUnit, masterBusinessUnit );
        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold( itemMasterHoldRequestDTO ).isIsOnHold();
        response.setPartIsOnHold( partIsOnHold );
        
        response.setIpList( ipList );
        response.setAvailableSerials( availableSerials );
        
        return response;
    }
    
    public InspectListResponseDTO getIPInspectList ( InspectListRequestDTO req ) {
        InspectListResponseDTO response = new InspectListResponseDTO();
        List<String> busUnits = new ArrayList();
        busUnits.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            busUnits.add( userInfo.getMasterBusinessUnit() );
        }
        List<IPInspectRecord> ipList = inspectionDAO.getIPInspectList( busUnits, req.getWorkOrder(), req.getOperation(), req.getStepOrder(), req.getStepOrderSub(), "", userInfo.getRestrictCustomer() );
        response.setRecords( ipList );
        
        return response;
    }
    
    public InspectListResponseDTO getIPInspectListForPartNumber ( InspectListRequestForPartNumberDTO req ) {
        InspectListResponseDTO response = new InspectListResponseDTO();
        List<String> busUnits = new ArrayList();
        busUnits.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            busUnits.add( userInfo.getMasterBusinessUnit() );
        }
        List<IPInspectRecord> ipList = inspectionDAO.getIPInspectList( busUnits, "", "", null, null, req.getPartNumber(), userInfo.getRestrictCustomer() );
        response.setRecords( ipList );
        
        return response;
    }
    
    public InspectTypeListResponseDTO getIpTypeList () {
        List<IpType> list = inspectionDAO.getIpTypes( userInfo.getBusinessUnit() );
        InspectTypeListResponseDTO response = new InspectTypeListResponseDTO();
        response.setTypes( list );
        return response;
    }
    
    private void critType(StringBuilder sql, QuerySpecificDTO curr) {
        List vals = curr.getValues();
        String temp = vals.get(0).toString();
        switch(temp) {
            case "C":
                sql.append("IP_RESULT.CRIT_TYPE IN ('C','I','P','R','X')");
                break;
            case "S":
                sql.append("IP_RESULT.CRIT_TYPE IN ('S', 'D')");
                break;
            default:
                logger.error("Unexpected value in critType handling request: " + temp);
                if("AND".equals(curr.getRelation())) {
                    sql.append("(1 = 1)"); // don't cause AND to fail
                } else {
                    sql.append("(1 <> 1)"); // don't cause OR to succeed
                }
                break;
        }
    }
    
    private void appToFracas(StringBuilder sql) {
        sql.append("((EXISTS (SELECT IPSN FROM IP_RESULT \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = IP_RESULT.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE IP_RESULT.IPSN = IP_RECORD.IPSN AND IP_RESULT.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT IPSN FROM IP_RESULT \n");
        sql.append("INNER JOIN G_DEFECT_CODES ON G_DEFECT_CODES.DEFECT_CODE = IP_RESULT.DEFECT_CODE AND G_DEFECT_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE IP_RESULT.IPSN = IP_RECORD.IPSN AND IP_RESULT.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT AND G_DEFECT_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CONTRACT FROM G_PROJECT \n");
        sql.append("WHERE (G_PROJECT.CONTRACT = IP_RECORD.CONTRACT OR G_PROJECT.PROJECT = IP_RECORD.PROJECT) \n");
        sql.append("AND G_PROJECT.BUSINESS_UNIT IN (:buList) AND G_PROJECT.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT V_NUMBER FROM G_VENDOR WHERE G_VENDOR.V_NUMBER = IP_RECORD.SUPPLIER  \n");
        sql.append("AND G_VENDOR.BUSINESS_UNIT IN (:buList) AND G_VENDOR.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER WHERE G_CUSTOMER.CUSTOMER_NUMBER = IP_RECORD.CUSTOMER_NUMBER \n");
        sql.append("AND G_CUSTOMER.BUSINESS_UNIT IN (:buList) AND G_CUSTOMER.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT PART_NUMBER FROM G_ITEM_MASTER WHERE G_ITEM_MASTER.PART_NUMBER = IP_RECORD.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT PROGRAM_CODE FROM G_PROGRAM_CODE WHERE G_PROGRAM_CODE.PROGRAM_CODE = IP_RECORD.PROGRAM_CODE \n");
        sql.append("AND G_PROGRAM_CODE.BUSINESS_UNIT IN (:buList) AND G_PROGRAM_CODE.APPLIES_TO_FRACAS = 'T'))) ");
    }
    
    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_CRITERIA_TYPE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN IP_RESULT ")) {
                        String join = "LEFT JOIN IP_RESULT ON IP_RESULT.IPSN = IP_RECORD.IPSN AND IP_RESULT.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    // specialHandling method From utilService may be used instead of this method
    public void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch(crit) {
                case "SHAND_APP_TO_FRACAS":
                    appToFracas(sql);
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_CRITERIA_TYPE":
                    sql.append("(");
                    critType(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ( "AND".equals(curr.getRelation()) ) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if(specIdx > -1) {
            specialHandlingJoins(qOptions);
        }
    }

    private void addShowTrace(QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();
        SelectDTO dto;

        // add fields to select
        // We'll be inserting starting at the beginning
        int i = 0;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.QUANTITY");
        dto.setSelectAs("QUANTITY");
        dto.setDisplayKey("QUANTITY");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.SERIAL_NUM");
        dto.setSelectAs("SERIAL_NUM");
        dto.setDisplayKey("SERIAL_NUMBER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.LOT_CODE");
        dto.setSelectAs("LOT_CODE");
        dto.setDisplayKey("LOT_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.HEAT_CODE");
        dto.setSelectAs("HEAT_CODE");
        dto.setDisplayKey("HEAT_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.DATE_CODE");
        dto.setSelectAs("DATE_CODE");
        dto.setDisplayKey("DATE_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("IP_TRANSACT.IP_TRANSACT_SN");
        dto.setSelectAs("IP_TRANSACT_SN");
        dto.setDisplayKey("IP_TRANSACT_SN");
        selects.add(i, dto);
    }

    private void addShowTraceJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();

        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN IP_TRANSACT ")) {
            String join = "LEFT JOIN IP_TRANSACT ON IP_TRANSACT.IPSN = IP_RECORD.IPSN AND IP_TRANSACT.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT";
            joins.add(join);
        }
    }


    public InspectListResponseDTO queryIPInspectList(QueryRequestDTO req) throws Throwable {
        InspectListResponseDTO response = new InspectListResponseDTO();

        IpPwadmin ipPwadmin = securityDAO.getIpPwadmin( userInfo.getSecurityGroups(), userInfo.getBusinessUnit() );
        
        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        // handle showTrace
        if(req.getShowTrace() != null && req.getShowTrace()) {
            addShowTrace(qOptions);
            addShowTraceJoins(qOptions);
        }

        if (ipPwadmin == null || !"T".equals(ipPwadmin.getAllowViewEditInspections())) {
            StringBuilder sb = new StringBuilder();
            sb.append("AND (IP_RECORD.INSP_STATUS = 'W' ");
            sb.append(" OR IP_RECORD.STARTED_BY = ");
            sb.append(StringHelper.stringToSQLString(userInfo.getLoginId()));
            sb.append(" OR IP_RECORD.INSP_BY = ");
            sb.append(StringHelper.stringToSQLString(userInfo.getLoginId()));
            sb.append(")");
            qOptions.getCriteria().add(sb.toString());
        }
        
        List<String> buList = new ArrayList();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }
        
        String cond = projectAccess.createProjectSQL("IP_RECORD.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);
        
        StringBuilder insp = new StringBuilder(128);
        boolean waiting = Boolean.TRUE.equals(req.getWaitingInspection());
        boolean started = Boolean.TRUE.equals(req.getStartedInspection());
        boolean completed = Boolean.TRUE.equals(req.getCompletedInspection());
        if ( waiting || started || completed ) {
            List<String> inspList = new ArrayList<>();
            if(waiting) {
                inspList.add("'W'");
            }
            if(started) {
                inspList.add("'S'");
            }
            if(completed) {
                inspList.add("'C'");
            }

            insp.append("( IP_RECORD.INSP_STATUS ");
            
            if(inspList.size() > 1) {
                insp.append("IN (");
                boolean first = true;
                for(String item : inspList) {
                    if(!first) {
                        insp.append(", ");
                    } else {
                        first = false;
                    }
                    insp.append(item);
                }
                insp.append(")");
            } else {
                insp.append("= ");
                insp.append(inspList.get(0));
            }
            insp.append(")");
        }
        
        if(insp.length() > 0) {
            StringBuilder sb = new StringBuilder(256);
            sb.append(" AND ");
            sb.append(insp);
            qOptions.getCriteria().add(sb.toString());
        }

        if(req.getSubStepOrder()!= null) {
            StringBuilder sb = new StringBuilder(256);
            sb.append(" AND ");
            sb.append("( IP_RECORD.STEP_ORDER_SUB = " + req.getSubStepOrder() + " )");
            qOptions.getCriteria().add(sb.toString());
        }
        
        Map<Long, List<IPInspectRecord>> resultMap = inspectionDAO.queryIpListPagination(buList, qOptions, req.getrStatus(), req.getLoadOptions(), req.getExportingData(), userInfo.getLoginId(), req.getShowTrace());

        List<IPInspectRecord> resultList = new ArrayList<>();
        Long totalCount = 0L;
        if(!resultMap.isEmpty()){
            Map.Entry<Long, List<IPInspectRecord>> entry = resultMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            resultList = entry.getValue();
        }

        response.setRecords(resultList);
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            response.setTotalCount(totalCount);
        }

        return response;
    }
}
