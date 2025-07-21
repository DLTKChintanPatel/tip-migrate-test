// LINT_TAG 52C61FC97DFB2646F31E7F1494B3CBC61F0194A2F44E7B66432FD7EBFE7F1595
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.NcCauseCodePortableParametersDTO;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.NcVoidDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.dto.NcVoidDataRequestDTO;
import com.tiptech.tipqaservices.dto.NcVoidDataResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
import static java.util.Objects.requireNonNull;

@Service(value = "NonconformanceListService")
@Scope("singleton")
public class NonconformanceListService {
    
    final static Logger logger = LogManager.getLogger(NonconformanceListService.class);
    
    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilService utilService;
    
    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    public NonconformanceListResponseDTO getNonconformanceList(NonconformanceListRequestDTO request) throws Exception{
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        String atRework = request.getAtRework();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = null;
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        String partNum = request.getPartNum();
        String ncStatus = request.getNcStatus();
        boolean showLimitedRecord = request.isShowLimitedRecord();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if (businessUnit != null) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        }

        if ("".equals(orderNum)) {
            orderNum = null;
        }
        if ("".equals(operation)) {
            operation = null;
        }
        if ("".equals(stepOrder)) {
            stepOrder = null;
        }
        if ("".equals(subStepOrder)) {
            subStepOrder = null;
        }
        if ("".equals(partNum)) {
            partNum = null;
        }
        if (serialsList != null && serialsList.isEmpty()) {
            serialsList = null;
        }

        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null){
            for (int i=0; i<serialsList.size(); i++){
                if (i<serialsList.size()-1){
                    serials = serials+"'"+serialsList.get(i)+"', ";
                } else {
                    serials = serials+"'"+serialsList.get(i)+"'";
                }
            }
        } else {
            serials = null;
        }
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
//        response.setNonconformanceList(nonconformanceListDAO.getNonconformanceList(atRework, businessUnit, masterBusinessUnit, serials, orderNum, operation, stepOrder, subStepOrder, partNum));
        List<NonconformanceListDTO> nonconformanceTempList = nonconformanceListDAO.getNonconformanceList(atRework, businessUnits,
                serials, orderNum, operation, stepOrder, subStepOrder, partNum, ncStatus, showLimitedRecord);
        List<NonconformanceListDTO> nonconformanceList = new ArrayList();
        for(NonconformanceListDTO nonconformanceItem: nonconformanceTempList){
            if (!exportLicenseSvc.exportRestricted(nonconformanceItem.getNcPn(), "", false)) {
                nonconformanceList.add(nonconformanceItem);
            }
        }
        response.setNonconformanceList(nonconformanceList);
        return response;
    }
    //mwi 6/6/2016 #31965 - returns a list of open (have not been closed or voided) nonconformances
    public NonconformanceListResponseDTO getOpenNcData(NonconformanceListRequestDTO request) throws Exception{   
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String serialNumber = request.getSerialNumber();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if ("".equals(orderNum)) {
            orderNum = null;
        }
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
        response.setNonconformanceList(nonconformanceListDAO.getOpenNcData(businessUnit, masterBusinessUnit, orderNum, serialNumber));
        return response;
    }

    private void addShowLine(QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();
        SelectDTO dto;
        // add fields to select
        // We'll be inserting starting at the beginning

        //NCLINE
        int i = 0;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.NC_LETTER");
        dto.setSelectAs("NEW_NC_LETTER");
        dto.setDisplayKey("SLD_NEW_NC_LETTER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.LINE_QTY");
        dto.setSelectAs("NEW_LINE_QTY");
        dto.setDisplayKey("SLD_NEW_LINE_QTY");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DEFECT_QTY");
        dto.setSelectAs("NEW_DEFECT_QTY");
        dto.setDisplayKey("SLD_NEW_DEF_QTY");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.CAUSE_CODE");
        dto.setSelectAs("NEW_CAUSE_CODE");
        dto.setDisplayKey("SLD_NEW_CAUSECODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DISPOSITION");
        dto.setSelectAs("NEW_DISPOSITION");
        dto.setDisplayKey("SLD_NEW_DISPCODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DEFECT_CODE");
        dto.setSelectAs("NEW_DEFECT_CODE");
        dto.setDisplayKey("SLD_NEW_DEFCODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_DEFECT_CODES.DEF_LONG_DESC");
        //dto.setDbField("(SELECT DISTINCT DEF_LONG_DESC FROM G_DEFECT_CODES WHERE NCLINE.DEFECT_CODE = G_DEFECT_CODES.DEFECT_CODE AND (G_DEFECT_CODES.R_STATUS = 'A') AND (G_DEFECT_CODES.BUSINESS_UNIT IN ( :buList )))");
        dto.setSelectAs("NEW_DEFECT_DESC");
        dto.setDisplayKey("SLD_NEW_DEFDESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.PROCESS_CODE");
        dto.setSelectAs("NEW_PROCESS_CODE");
        dto.setDisplayKey("SLD_NEW_PROCCODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_PROCESS_CODES.PROCESS_DESC");
        //dto.setDbField("(SELECT DISTINCT PROCESS_DESC FROM G_PROCESS_CODES WHERE NCLINE.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE AND (G_PROCESS_CODES.R_STATUS = 'A') AND (G_PROCESS_CODES.BUSINESS_UNIT IN ( :buList )))");
        dto.setSelectAs("NEW_PROCESS_DESC");
        dto.setDisplayKey("SLD_NEW_PROCDESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DISP_PN");
        dto.setSelectAs("NEW_DISP_PN");
        dto.setDisplayKey("SLD_NEW_SUBPART");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DISP_PN_SN");
        dto.setSelectAs("NEW_DISP_PN_SN");
        dto.setDisplayKey("SLD_NEW_SUBPART_SN");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.CHILD_DOC_NCSN");
        dto.setSelectAs("NEW_CHILD_DOC_NCSN");
        dto.setDisplayKey("SLD_NEW_CHILDNUM");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.DEFECT_LOCATION");
        dto.setSelectAs("NEW_DEFECT_LOCATION");
        dto.setDisplayKey("SLD_NEW_DEFLOC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.COMPLAINT_CODE");
        dto.setSelectAs("NEW_COMPLAINT_CODE");
        dto.setDisplayKey("SLD_NEW_COMPLAINTCODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.CANUMBER");
        dto.setSelectAs("NEW_CANUMBER");
        dto.setDisplayKey("SLD_NEW_CANUM");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.REFERENCE_DESIGNATOR");
        dto.setSelectAs("NEW_REFERENCE_DESIGNATOR");
        dto.setDisplayKey("SLD_NEW_REFDESIG");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE.RESPONSIBLE_USER");
        dto.setSelectAs("RESPONSIBLE_USER");
        dto.setDisplayKey("RESPONSIBLE_USER");
        selects.add(i, dto);

        //NCLINE_D
        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.NC_LETTER");
        dto.setSelectAs("WD_NC_LETTER");
        dto.setDisplayKey("SLD_WD_NC_LETTER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.LINE_NUMBER");
        dto.setSelectAs("WD_LINE_NUMBER");
        dto.setDisplayKey("SLD_WD_LINENUM");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.LINE_QTY");
        dto.setSelectAs("WD_LINE_QTY");
        dto.setDisplayKey("SLD_WD_QTY");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.DISPOSITION");
        dto.setSelectAs("WD_DISPOSITION");
        dto.setDisplayKey("SLD_WD_DISPCODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_DISP_CODES.DIS_LONG_DESC");
        //dto.setDbField("(SELECT DISTINCT DIS_LONG_DESC FROM G_DISP_CODES WHERE NCLINE_D.DISPOSITION = G_DISP_CODES.DIS_CODE AND G_DISP_CODES.R_STATUS = 'A' AND G_DISP_CODES.BUSINESS_UNIT IN (:buList))");
        dto.setSelectAs("WD_DISP_DESC");
        dto.setDisplayKey("SLD_WD_DISPDESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.CAUSE_CODE");
        dto.setSelectAs("WD_CAUSE_CODE");
        dto.setDisplayKey("SLD_WD_CAUSECODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.COST_OF_QUALITY");
        dto.setSelectAs("WD_COST_OF_QUALITY");
        dto.setDisplayKey("SLD_WD_COSTQUAL");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.ROUTE_CODE");
        dto.setSelectAs("WD_ROUTE_CODE");
        dto.setDisplayKey("SLD_WD_ROUTECODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.DISP_PN");
        dto.setSelectAs("WD_DISP_PN");
        dto.setDisplayKey("SLD_WD_SUBPART");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.DISP_PN_SN");
        dto.setSelectAs("WD_DISP_PN_SN");
        dto.setDisplayKey("SLD_WD_SUBPART_SN");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.REFERENCE_DESIGNATOR");
        dto.setSelectAs("WD_REFERENCE_DESIGNATOR");
        dto.setDisplayKey("SLD_WD_REFDESIG");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.SUBTIER_SUPPLIER");
        dto.setSelectAs("WD_SUBTIER_SUPPLIER");
        dto.setDisplayKey("SLD_WD_SUBSUPPLIER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.CUSTOMER_REPORTABLE");
        dto.setSelectAs("WD_CUSTOMER_REPORTABLE");
        dto.setDisplayKey("SLD_WD_CUSTOMER_REPORTABLE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_D.CHILD_DOC_NCSN");
        dto.setSelectAs("WD_CHILD_DOC_NCSN");
        dto.setDisplayKey("SLD_WD_CHILDNUM");
        selects.add(i, dto);

        // NCLINE_C
        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_C.NC_LETTER");
        dto.setSelectAs("WCA_NC_LETTER");
        dto.setDisplayKey("SLD_WCA_NC_LETTER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_C.CORR_CODE");
        dto.setSelectAs("WCA_CORR_CODE");
        dto.setDisplayKey("SLD_WCA_CACODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_CA_CODE.CORRECT_LONG_DESC");
        //dto.setDbField("(SELECT DISTINCT CORRECT_LONG_DESC FROM G_CA_CODE WHERE NCLINE_C.CORR_CODE = G_CA_CODE.CORRECT_CODE AND G_CA_CODE.R_STATUS = 'A' AND G_CA_CODE.BUSINESS_UNIT IN (:buList))");
        dto.setSelectAs("WCA_CORRECT_DESC");
        dto.setDisplayKey("SLD_WCA_CADESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_C.CA_CODE");
        dto.setSelectAs("WCA_CA_CODE");
        dto.setDisplayKey("SLD_WCA_CAUSECODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_CAUSE_CODES.CAUSE_LONG_DESC");
        //dto.setDbField("(SELECT DISTINCT CAUSE_LONG_DESC FROM G_CAUSE_CODES WHERE NCLINE_C.CA_CODE = G_CAUSE_CODES.CAUSE_CODE AND G_CAUSE_CODES.R_STATUS = 'A' AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList))");
        dto.setSelectAs("WCA_CAUSE_DESC");
        dto.setDisplayKey("SLD_WCA_CAUSEDESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_C.SUBTIER_SUPPLIER");
        dto.setSelectAs("WCA_SUBTIER_SUPPLIER");
        dto.setDisplayKey("SLD_WCA_SUBSUPPLIER");
        selects.add(i, dto);

        // NCLINE_CLS
        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_CLS.NC_LETTER");
        dto.setSelectAs("WCL_NC_LETTER");
        dto.setDisplayKey("SLD_WCL_NC_LETTER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_CLS.LINE_NUMBER");
        dto.setSelectAs("WCL_LINE_NUMBER");
        dto.setDisplayKey("SLD_WCL_LINENUM");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("NCLINE_CLS.PHYSICAL_QTY");
        dto.setSelectAs("WCL_PHYSICAL_QTY");
        dto.setDisplayKey("SLD_WCL_PHYS_QTY");
        selects.add(i, dto);

    }
    
    private void addShowLineJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        
        if(!StringHelper.stringListHasSubstring(joins, "JOIN NCLINE ")) {
            joins.add("LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN NCLINE_C ")) {
            joins.add("LEFT JOIN NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN NCLINE_D ")) {
            joins.add("LEFT JOIN NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN NCLINE_CLS ")) {
            joins.add("LEFT JOIN NCLINE_CLS ON NCLINE_D.NCSN = NCLINE_CLS.NCSN AND NCLINE_D.NC_LETTER = NCLINE_CLS.NC_LETTER AND NCLINE_D.LINE_NUMBER = NCLINE_CLS.LINE_NUMBER AND NCLINE_D.BUSINESS_UNIT = NCLINE_CLS.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_DEFECT_CODES ")) {
            joins.add("LEFT JOIN G_DEFECT_CODES ON G_DEFECT_CODES.DEFECT_CODE = NCLINE.DEFECT_CODE  AND G_DEFECT_CODES.R_STATUS = 'A' AND G_DEFECT_CODES.BUSINESS_UNIT IN ( :buList )");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_PROCESS_CODES ")) {
            joins.add("LEFT JOIN G_PROCESS_CODES ON G_PROCESS_CODES.PROCESS_CODE = NCLINE.PROCESS_CODE AND G_PROCESS_CODES.R_STATUS = 'A' AND G_PROCESS_CODES.BUSINESS_UNIT IN ( :buList )");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_DISP_CODES ")) {
            joins.add("LEFT JOIN G_DISP_CODES ON NCLINE_D.DISPOSITION = G_DISP_CODES.DIS_CODE AND G_DISP_CODES.R_STATUS = 'A' AND G_DISP_CODES.BUSINESS_UNIT IN ( :buList )");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_CA_CODE ")) {
            joins.add("LEFT JOIN G_CA_CODE ON NCLINE_C.CORR_CODE = G_CA_CODE.CORRECT_CODE AND G_CA_CODE.R_STATUS = 'A' AND G_CA_CODE.BUSINESS_UNIT IN (:buList)");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_CAUSE_CODES ")) {
            joins.add("LEFT JOIN G_CAUSE_CODES ON NCLINE_C.CA_CODE = G_CAUSE_CODES.CAUSE_CODE AND G_CAUSE_CODES.R_STATUS = 'A' AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList)");
        }
    }

    private void addShowTrace(QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();
        SelectDTO dto;
        
        // add fields to select
        // We'll be inserting starting at the beginning
        int i = 0;
        dto = new SelectDTO();
        dto.setDbField("NC_SERIAL_MASTER.QUANTITY");
        dto.setSelectAs("NCM_QTY");
        dto.setDisplayKey("QUANTITY");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("NC_SERIAL_MASTER.SN");
        dto.setSelectAs("NCM_SN");
        dto.setDisplayKey("SERIAL_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("NC_SERIAL_MASTER.LOT_CODE");
        dto.setSelectAs("NCM_LOT_CODE");
        dto.setDisplayKey("LOT_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("NC_SERIAL_MASTER.HEAT_CODE");
        dto.setSelectAs("NCM_HEAT_CODE");
        dto.setDisplayKey("HEAT_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("NC_SERIAL_MASTER.DATE_CODE");
        dto.setSelectAs("NCM_DATE_CODE");
        dto.setDisplayKey("DATE_CODE");
        selects.add(i, dto);
    }
    
    private void addShowTraceJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_SERIAL_CREATE TNSC ")) {
            String join = "LEFT JOIN NC_SERIAL_CREATE TNSC ON TNSC.NCSN = NONCONFORM.NCSN  AND TNSC.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND TNSC.NC_LETTER = NCLINE.NC_LETTER";
            joins.add(join);
        }
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_SERIAL_DISP TNSD ")) {
            String join = "LEFT JOIN NC_SERIAL_DISP TNSD ON TNSD.NCSN = NONCONFORM.NCSN  AND TNSD.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND TNSD.NC_LETTER = NCLINE_D.NC_LETTER AND TNSD.LINE_NUMBER = NCLINE_D.LINE_NUMBER";
            joins.add(join);
        }
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_SERIAL_MASTER ")) {
            String join = "LEFT JOIN NC_SERIAL_MASTER ON NC_SERIAL_MASTER.NCSN = NONCONFORM.NCSN AND NC_SERIAL_MASTER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND ((TNSD.NC_TRANSACT_SN IS NULL and NC_SERIAL_MASTER.NC_TRANSACT_SN = TNSC.NC_TRANSACT_SN) OR (NC_SERIAL_MASTER.NC_TRANSACT_SN = TNSD.NC_TRANSACT_SN))";
            joins.add(join);
        }
    }

    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_APP_TO_FRACAS":
                    break;
                case "SHAND_PURCH_PRICE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_RECORD ")) {
                        String join = "LEFT JOIN RI_RECORD ON RI_RECORD.RECEIVER_NUM = NONCONFORM.NC_REC_NUM AND RI_RECORD.BUSINESS_UNIT IN (:buList)";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN G_WORK_ORDERS ")) {
                        String join = "LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = NONCONFORM.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT IN (:buList)";
                        joins.add(join);
                    }
                    break;
                case "SHAND_CAUSE_CODE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE ")) {
                        String join = "LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ")) {
                        String join = "LEFT JOIN NCLINE_C NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ")) {
                        String join = "LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_REF_DESIGNATOR":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE ")) {
                        String join = "LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ")) {
                        String join = "LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_DISP_PN":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE ")) {
                        String join = "LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ")) {
                        String join = "LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_SUBTIER_SUPP":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE ")) {
                        String join = "LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ")) {
                        String join = "LEFT JOIN NCLINE_C NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ")) {
                        String join = "LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_NC_SERIAL":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_SERIAL_MASTER ")) {
                        String join = "LEFT JOIN NC_SERIAL_MASTER ON NC_SERIAL_MASTER.NCSN = NONCONFORM.NCSN AND NC_SERIAL_MASTER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_SERIAL_CREATE NSC ")) {
                        String join = "LEFT JOIN NC_SERIAL_CREATE NSC ON NSC.NCSN = NONCONFORM.NCSN AND NSC.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND NSC.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN";
                        joins.add(join);
                    }
                    break;
                case "SHAND_NC_WORK_ORDER":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_MULTIPLE_WORK_ORDERS ") && !"WHICH_IS_BLANK".equals(entry.getOp().getDisplayKey())) {
                        String join = "LEFT JOIN NC_MULTIPLE_WORK_ORDERS ON NC_MULTIPLE_WORK_ORDERS.NCSN = NONCONFORM.NCSN and NC_MULTIPLE_WORK_ORDERS.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_NC_MEMO":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE ")) {
                        String join = "LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ")) {
                        String join = "LEFT JOIN NCLINE_C NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ")) {
                        String join = "LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_CLS ")) {
                        String join = "LEFT JOIN NCLINE_CLS NCLINE_CLS ON NCLINE.NCSN = NCLINE_CLS.NCSN AND NCLINE.NC_LETTER = NCLINE_CLS.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_CLS.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_MEMO_TEXT ")) {
                        String join = " LEFT JOIN ( SELECT NC_TASK_PLAN.NCSN, NC_TASK_PLAN.TASK_PLAN_MTSN, NC_TASK_PLAN.RESULT_MTSN, NC_TASK_PLAN.NC_LETTER, NC_TASK_PLAN.BUSINESS_UNIT FROM NC_TASK_PLAN) NCT " +
                                " ON NCLINE.NCSN = NCT.NCSN AND NCLINE.NC_LETTER = NCT.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCT.BUSINESS_UNIT" +
                                " LEFT JOIN NC_MEMO_TEXT NC_MEMO_TEXT ON " +
                                " NC_MEMO_TEXT.R_STATUS = 'A' " +
                                " AND NC_MEMO_TEXT.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT" +
                                " AND (NCLINE.INVESTIGATION_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE.NCLINE_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE_C.CAUSE_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE_C.CORRECT_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE_CLS.CLOSE_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE_D.DISP_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NCLINE_D.INVESTIGATION_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NONCONFORM.APPROVAL_MTSN = NC_MEMO_TEXT.MTSN " +
                                " OR NONCONFORM.PHYS_ACCOUNT_MTSN = NC_MEMO_TEXT.MTSN" +
                                " OR NCT.RESULT_MTSN = NC_MEMO_TEXT.MTSN" +
                                " OR NCT.TASK_PLAN_MTSN = NC_MEMO_TEXT.MTSN) ";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    private void appToFracas(StringBuilder sql) {
        sql.append("((EXISTS (SELECT NCSN FROM NCLINE \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = NCLINE.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE.NCSN = NONCONFORM.NCSN AND NCLINE.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT NCSN FROM NCLINE \n");
        sql.append("INNER JOIN G_DEFECT_CODES ON G_DEFECT_CODES.DEFECT_CODE = NCLINE.DEFECT_CODE AND G_DEFECT_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE.NCSN = NONCONFORM.NCSN AND NCLINE.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_DEFECT_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT NCSN FROM NCLINE_C \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = NCLINE_C.CORR_CODE AND G_CA_CODE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE_C.NCSN = NONCONFORM.NCSN AND NCLINE_C.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CONTRACT FROM G_PROJECT \n");
        sql.append("WHERE (G_PROJECT.CONTRACT = NONCONFORM.NC_CONTRACT OR G_PROJECT.PROJECT = NONCONFORM.NC_PROJECT) \n");
        sql.append("AND G_PROJECT.BUSINESS_UNIT IN (:buList) AND G_PROJECT.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT V_NUMBER FROM G_VENDOR WHERE G_VENDOR.V_NUMBER = NONCONFORM.NC_SUPPLIER  \n");
        sql.append("AND G_VENDOR.BUSINESS_UNIT IN (:buList) AND G_VENDOR.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER WHERE G_CUSTOMER.CUSTOMER_NUMBER = NONCONFORM.CUSTOMER_NUMBER \n");
        sql.append("AND G_CUSTOMER.BUSINESS_UNIT IN (:buList) AND G_CUSTOMER.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT PART_NUMBER FROM G_ITEM_MASTER WHERE G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN \n");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT PROGRAM_CODE FROM G_PROGRAM_CODE WHERE G_PROGRAM_CODE.PROGRAM_CODE = NONCONFORM.NC_PROGRAMCODE \n");
        sql.append("AND G_PROGRAM_CODE.BUSINESS_UNIT IN (:buList) AND G_PROGRAM_CODE.APPLIES_TO_FRACAS = 'T'))) ");
    }

    private void notAppToFracas(StringBuilder sql) {
        sql.append("((NOT EXISTS (SELECT NCSN FROM NCLINE \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = NCLINE.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE.NCSN = NONCONFORM.NCSN AND NCLINE.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT NCSN FROM NCLINE \n");
        sql.append("INNER JOIN G_DEFECT_CODES ON G_DEFECT_CODES.DEFECT_CODE = NCLINE.DEFECT_CODE AND G_DEFECT_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE.NCSN = NONCONFORM.NCSN AND NCLINE.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_DEFECT_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT NCSN FROM NCLINE_C \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = NCLINE_C.CORR_CODE AND G_CA_CODE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE NCLINE_C.NCSN = NONCONFORM.NCSN AND NCLINE_C.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CONTRACT FROM G_PROJECT \n");
        sql.append("WHERE (G_PROJECT.CONTRACT = NONCONFORM.NC_CONTRACT OR G_PROJECT.PROJECT = NONCONFORM.NC_PROJECT) \n");
        sql.append("AND G_PROJECT.BUSINESS_UNIT IN (:buList) AND G_PROJECT.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT V_NUMBER FROM G_VENDOR WHERE G_VENDOR.V_NUMBER = NONCONFORM.NC_SUPPLIER  \n");
        sql.append("AND G_VENDOR.BUSINESS_UNIT IN (:buList) AND G_VENDOR.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER WHERE G_CUSTOMER.CUSTOMER_NUMBER = NONCONFORM.CUSTOMER_NUMBER \n");
        sql.append("AND G_CUSTOMER.BUSINESS_UNIT IN (:buList) AND G_CUSTOMER.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT PART_NUMBER FROM G_ITEM_MASTER WHERE G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN \n");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT PROGRAM_CODE FROM G_PROGRAM_CODE WHERE G_PROGRAM_CODE.PROGRAM_CODE = NONCONFORM.NC_PROGRAMCODE \n");
        sql.append("AND G_PROGRAM_CODE.BUSINESS_UNIT IN (:buList) AND G_PROGRAM_CODE.APPLIES_TO_FRACAS = 'T'))) ");
    }

    private void purchPrice(StringBuilder sql, QuerySpecificDTO curr) {
        List<String> columns = new ArrayList<>();
        columns.add("RI_RECORD.PURCH_PRICE");
        columns.add("G_WORK_ORDERS.PART_STD_COST");
        String template = curr.getOp().getTemplate();
        List vals = curr.getValues();
        String temp = vals.get(0).toString();
        String temp2 = "";
        if(vals.size() > 1) {
            temp2 = vals.get(1).toString();
        }
        boolean isFirst = true;
        for(String col : columns) {
            String crit = template.replace("col", col);
            if(crit.contains("snip2")) {
                crit = crit.replace("snip2", temp2);
            }
            crit = crit.replace("snip", temp);
            if(!isFirst) {
                sql.append("\n OR ");
            }
            sql.append("(").append(crit).append(")");
            isFirst = false;
        }
    }
    
    private void causeCode(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NCLINE.CAUSE_CODE");
        columns.add("NCLINE_D.CAUSE_CODE");
        columns.add("NCLINE_C.CA_CODE");
        String key = "QBNCcauseCode";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    private void refDesignator(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NCLINE.REFERENCE_DESIGNATOR");
        columns.add("NCLINE_D.REFERENCE_DESIGNATOR");
        String key = "QBNCrefDesignator";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }
    
    private void subPartNum(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NCLINE.DISP_PN");
        columns.add("NCLINE_D.DISP_PN");
        String key = "QBNCsubPartNum";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    private void subtierSupplier(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NCLINE_D.SUBTIER_SUPPLIER");
        columns.add("NCLINE_C.SUBTIER_SUPPLIER");
        String key = "QBNCsubtierSupp";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }
    
    private void allocateTraceable(StringBuilder sql) {
        sql.append("(").append("NC_SERIAL_CREATE.NC_SERIAL_CREATE_PK IS NOT NULL").append(")");
    }

    private void allocateWorkOrder(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NONCONFORM.WORK_ORDER");
        if(!"WHICH_IS_BLANK".equals(curr.getOp().getDisplayKey())) {
            columns.add("NC_MULTIPLE_WORK_ORDERS.WORK_ORDER");
        }
        String key = "QBNCworkOrder";
        queryService.textSpecial(columns, sql, curr, variables, key);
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
                    if (!"E".equals(curr.getValues().get(0).toString())) {
                        if ("T".equals(curr.getValues().get(0).toString())) {
                            appToFracas(sql);
                        } else {
                            notAppToFracas(sql);
                        }
                        criteria.set(critIdx, sql.toString());
                    } else {
                        sql.append("(1 = 1)");
                        criteria.set(critIdx, sql.toString());
                    }
                    break;
                case "SHAND_PURCH_PRICE":
                    sql.append("(");
                    purchPrice(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_CAUSE_CODE":
                    sql.append("(");
                    causeCode(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_REF_DESIGNATOR":
                    sql.append("(");
                    refDesignator(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_DISP_PN":
                    sql.append("(");
                    subPartNum(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_SUBTIER_SUPP":
                    sql.append("(");
                    subtierSupplier(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_NC_SERIAL":
                    sql.append("(");
                    allocateTraceable(sql);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_NC_WORK_ORDER":
                    sql.append("(");
                    allocateWorkOrder(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_NC_MEMO":
                    sql.append("(");
                    buildOptimizedMemoTextQuery("NC_MEMO_TEXT.MEMO_TEXT", sql, curr);
                    //queryService.buildCriteriaString("NC_MEMO_TEXT.MEMO_TEXT", curr.getOp(), curr.getValues(), curr.getOp().getTemplate(), sql1);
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

    private QueryOptionsDTO getQueryOptionForFailChain(List<String> failChainList, List<Long> excludeNcSnList) {
        QueryOptionsDTO option = new QueryOptionsDTO();

        option.getCriteria().add(" AND (NONCONFORM.NC_FAIL_CHAIN IN (:failChainList)) ");
        option.getLists().put("failChainList", failChainList);

        option.getCriteria().add(" AND (NONCONFORM.NCSN NOT IN (:excludeNcSnList)) ");
        option.getLists().put("excludeNcSnList", excludeNcSnList);

        return option;
    }
    
    public NcSQMListResponseDTO queryListNc(QueryRequestDTO request) throws Throwable {
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        NcSQMListResponseDTO responseDTO = queryListPagination(qOptions, request.getIgnoreSupplierRestriction(), request.getShowLine(), request.getShowTrace(),
                request.getLimitToLevelOne(), request.getSupplierSiteCodeMap(), request.getIncludeFailChain(), request.getLoadOptions(), request.getExportingData());

        return responseDTO;
    }
    
    private String getStringQuery(String name, String val) {
        StringBuffer sb = new StringBuffer(256);
        String temp = val.replace("'", "''");
        sb.append("AND ").append(name).append(" ");
        if (temp.contains("%") || temp.contains("_")) {
            sb.append("LIKE");
        } else {
            sb.append("=");
        }
        sb.append(" '").append(temp).append("'");
        return sb.toString();
    }
    
    private void buildQuery(NcVoidDataRequestDTO req, QueryOptionsDTO qOptions) {
        List<String> crit = qOptions.getCriteria();
        Map<String,List> lists = qOptions.getLists();
        
        String temp = req.getNcnumber();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NCNUMBER", temp));
        }
        temp = req.getNcPn();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_PN", temp));
        }
        temp = req.getNcCommodity();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_COMMODITY", temp));
        }
        temp = req.getNcWhoResp();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_WHO_RESP", temp));
        }
        temp = req.getNcRecNum();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_REC_NUM", temp));
        }
        temp = req.getNcPo();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_PO", temp));
        }
        temp = req.getNcLn();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_LN", temp));
        }
        temp = req.getNcSupplier();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_SUPPLIER", temp));
        }
        temp = req.getNcSupPn();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_SUP_PN", temp));
        }
        temp = req.getNcFailChain();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_FAIL_CHAIN", temp));
        }
        temp = req.getNcReferenceDoc();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("NC_REFERENCE_DOC", temp));
        }
        temp = req.getWorkOrder();
        if ( StringUtils.isNotEmpty(temp)) {
            crit.add(getStringQuery("WORK_ORDER", temp));
        }
        List<String> ncs = req.getNcStatus();
        if ( ncs != null && !ncs.isEmpty()) {
            crit.add("AND NC_STATUS IN ( :ncStat )");
            lists.put("ncStat", ncs);
        }
    }
    
    public NcVoidDataResponseDTO getNcVoidData(NcVoidDataRequestDTO req) {
        NcVoidDataResponseDTO response = new NcVoidDataResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());

        QueryOptionsDTO qOptions = new QueryOptionsDTO();
        buildQuery(req, qOptions);
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypesToView = allowDenyMap.get("NCTypesView");
        List<NcVoidDTO> list = nonconformanceListDAO.getNcVoidData(businessUnitList, qOptions, req.getSupplierSiteCodeMap(), ncTypesToView, userInfo.isActivateSupplierBySiteCode());

        response.setList(list);

        return response;

    }

    public String getSpcialHandlingTableAndColumn(String specialFieldName) {
        String tableAndColumn="";
        switch (specialFieldName) {
            case "SHAND_NC_WORK_ORDER":
                tableAndColumn="NONCONFORM.WORK_ORDER";
                break;
            case "SHAND_NC_SERIAL":
                tableAndColumn="NONCONFORM.NC_SERIALS";
                break;
            default:
                break;
        }
        return tableAndColumn;
    }

    public Map<String,String> specialHandlingTabColNames(String module) {
        List<String> allSpecialFields = queryDAO.getSpecialFieldsByModule(module);
        Map<String,String> tabColNameMap = new HashMap<>();
        for (String fieldName : allSpecialFields) {
            String tableAndColumn=getSpcialHandlingTableAndColumn(fieldName);
            if (!isNullorEmpty(tableAndColumn)) {
                tabColNameMap.put(fieldName,tableAndColumn);
            }
        }
        return tabColNameMap;
    }

    private NcSQMListResponseDTO queryListPagination(QueryOptionsDTO qOptions, Boolean ignoreSupplierRestriction, Boolean showLine, Boolean showTrace,
                                                     Boolean limitToLevelOne, Map<String, Set<String>> supplierSiteCodeMap,
                                                     Boolean includeFailChain, Map<String, String> loadOptions, Boolean exportingData) throws Throwable {

        logger.debug("queryList start: " + Long.toString(System.currentTimeMillis()));

        NcSQMListResponseDTO response = new NcSQMListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypesToView = allowDenyMap.get("NCTypesView");
        List<String> ncTypesToEdit = allowDenyMap.get("NCTypesEdit");
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        logger.debug("queryList showLine: " + Long.toString(System.currentTimeMillis()));

        // handle showLine
        if (showLine != null && showLine) {
            addShowLineJoins(qOptions);
            // handle showTrace
            if(showTrace != null && showTrace) {
                addShowTrace(qOptions);
                addShowTraceJoins(qOptions);
            }
            addShowLine(qOptions);
        }

        if (limitToLevelOne != null && limitToLevelOne == true) {
            qOptions.getCriteria().add(" AND NONCONFORM.NC_FAIL_CHAIN_LVL = 1 ");
        }

        logger.debug("queryList special: " + Long.toString(System.currentTimeMillis()));

        if (!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        //Project Access
        String cond = projectAccess.createProjectSQL("NONCONFORM.NC_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        Map<Long, List<NcSQMListDTO>> resultMap = nonconformanceListDAO.getListNcForPagination(supplierSiteCodeMap ,
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, ncTypesToView, qOptions,
                buList, utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode(),
                userInfo.getLoginId(), !isNullorEmpty(userInfo.getRestrictSupplier()), includeFailChain, loadOptions, exportingData);

        List<NcSQMListDTO> ncRecords = new ArrayList<>();
        Long totalCount = 0L;
        if (!resultMap.isEmpty()) {
            Map.Entry<Long, List<NcSQMListDTO>> entry = resultMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            ncRecords = entry.getValue();
        }
        response.setTotalCount(totalCount);

        logger.debug("queryList viewOnly: " + Long.toString(System.currentTimeMillis()));

        HashMap<String, String> ncTypesAvailableToViewOnly = new HashMap<>();

        //NcTypes which are available to view and/or edit
        for(String key: ncTypesToView){
            ncTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
        }

        //Keep NcTypes which are available to view only(not available for edit)
        for(String key: ncTypesToEdit){
            ncTypesAvailableToViewOnly.remove(key);    //Key and value both are same
        }

        //Mark flag in read only CAs.
        for(NcSQMListDTO ncRecord : ncRecords){
            if (ncTypesAvailableToViewOnly.containsKey(ncRecord.getNcType())) {
                ncRecord.setIsNcViewOnly(Boolean.TRUE);
            } else {
                ncRecord.setIsNcViewOnly(Boolean.FALSE);
            }
        }

        logger.debug("queryList pwAdmin: " + Long.toString(System.currentTimeMillis()));

        NcPwadmin ncPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), NcPwadmin.class);
        response.setNcPwadmin(ncPwAdmin);
        response.setNcList(ncRecords);
        logger.debug("queryList done: " + Long.toString(System.currentTimeMillis()));

        return response;
    }

    // TODO Remove
    public NcSQMListResponseDTO getListNc() throws Throwable {
        QueryOptionsDTO qOptions = new QueryOptionsDTO();
        return queryListPagination(qOptions, false, false, false, null, null, null, null, false);
    }

    /**
     * Builds optimized memo text query based on all supported query types
     */
    private void buildOptimizedMemoTextQuery(String colName, StringBuilder sql, QuerySpecificDTO curr) throws Exception {
        if (curr.getValues() == null || curr.getValues().isEmpty()) {
            sql.append("1 = 1");
            return;
        }
        
        String searchValue = curr.getValues().get(0).toString();
        String opTemplate = curr.getOp().getTemplate();
        boolean isOracle = !nonconformanceDAO.isMSSQLDatabase();
        
        logger.debug("Template: " + opTemplate + ", SearchValue: " + searchValue);
        
        // Determine query type based on operation template
        // Check negated operations first to avoid conflicts
        if (isDoesNotContainOperation(opTemplate)) {
            // 6. Does not contain - negated optimized infix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR INSTR(" + colName + ", ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR CHARINDEX(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(", " + colName + ") = 0)");
            }
        } else if (isDoesNotStartWithOperation(opTemplate)) {
            // 5. Does not start with - negated optimized prefix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR DBMS_LOB.COMPARE(SUBSTR(")
                  .append(colName)
                  .append(", 1, LENGTH(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")), ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") != 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR LEFT(" + colName + ", LEN(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")) != ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")");
            }
        } else if (isDoesNotEndWithOperation(opTemplate)) {
            // 7. Does not end with - negated optimized suffix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR DBMS_LOB.COMPARE(SUBSTR(")
                  .append(colName)
                  .append(", LENGTH(")
                  .append(colName)
                  .append(") - LENGTH(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") + 1), ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") != 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR RIGHT(" + colName + ", LEN(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")) != ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")");
            }
        } else if (isEqualOperation(opTemplate)) {
            // 1. Equal
            if (isOracle) {
                // Oracle CLOB comparison using DBMS_LOB.COMPARE
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(")
                  .append(colName)
                  .append(", ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND " + colName);
                sql.append(" = ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")");
            }

        } else if (isStartsWithOperation(opTemplate)) {
            // 2. Starts with - optimized prefix search
            if (isOracle) {
                // Oracle CLOB starts with using DBMS_LOB.COMPARE
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(SUBSTR(")
                  .append(colName)
                  .append(", 1, LENGTH(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")), ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND LEFT(" + colName + ", LEN(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")) = ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")");
            }
        } else if (isContainsOperation(opTemplate)) {
            // 3. Contains - optimized infix search
            if (isOracle) {
                sql.append("(" + colName + " IS NOT NULL AND INSTR(" + colName + ", ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") > 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND CHARINDEX(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(", " + colName + ") > 0)");
            }
        } else if (isEndsWithOperation(opTemplate)) {
            // 4. Ends with - optimized suffix search
            if (isOracle) {
                // Oracle CLOB ends with using DBMS_LOB.COMPARE and LENGTH
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(SUBSTR(")
                  .append(colName)
                  .append(", LENGTH(")
                  .append(colName)
                  .append(") - LENGTH(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") + 1), ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND RIGHT(" + colName + ", LEN(")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")) = ")
                  .append(StringHelper.stringToSQLString(searchValue))
                  .append(")");
            }
        } else if (isContainedInListOperation(opTemplate, curr)) {
            // 8. Contained in List - handle multiple values
            sql.append("(" + colName + " IS NOT NULL AND (");
            for (int i = 0; i < curr.getValues().size(); i++) {
                if (i > 0) {
                    sql.append(" OR ");
                }
                String listValue = curr.getValues().get(i).toString();
                if (isOracle) {
                    sql.append("INSTR(" + colName + ", ")
                      .append(StringHelper.stringToSQLString(listValue))
                      .append(") > 0");
                } else {
                    sql.append("CHARINDEX(")
                      .append(StringHelper.stringToSQLString(listValue))
                      .append(", " + colName + ") > 0");
                }
            }
            sql.append("))");
        } else if (isBlankOperation(opTemplate)) {
            // 9. Which is blank - check for null or empty
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR LENGTH(" + colName + ") = 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR " + colName + " = '')");
            }
        } else if (isNotBlankOperation(opTemplate)) {
            // 10. Which is not blank - check for not null and not empty
            if (isOracle) {
                sql.append("(" + colName + " IS NOT NULL AND LENGTH(" + colName + ") > 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND " + colName + " != '')");
            }
        } else {
            // Fallback to original LIKE for unknown operations
            queryService.buildCriteriaString("" + colName + "", curr.getOp(), curr.getValues(), curr.getOp().getTemplate(), sql);
        }
    }

    /**
     * Helper methods to identify operation types based on template patterns
     */
    private boolean isEqualOperation(String template) {
        return template != null && (
            template.contains("col = 'snip'") || 
            template.contains("col = snip") ||
            template.matches(".*col\\s*=\\s*['\"]?snip['\"]?.*")
        );
    }

    private boolean isStartsWithOperation(String template) {
        return template != null && (
            template.contains("col LIKE 'snip%'") ||
            template.contains("LIKE 'snip%'") ||
            template.contains("col like 'snip%'") ||
            template.contains("like 'snip%'")
        );
    }

    private boolean isContainsOperation(String template) {
        boolean result = template != null && (
            template.contains("col LIKE '%snip%'") ||
            template.contains("LIKE '%snip%'") ||
            template.contains("col like '%snip%'") ||
            template.contains("like '%snip%'")
        );
        if (result) {
            logger.debug("CONTAINS pattern matched for template: " + template);
        }
        return result;
    }

    private boolean isEndsWithOperation(String template) {
        return template != null && (
            template.contains("col LIKE '%snip'") ||
            template.contains("LIKE '%snip'") ||
            template.contains("col like '%snip'") ||
            template.contains("like '%snip'")
        );
    }

    private boolean isDoesNotStartWithOperation(String template) {
        return template != null && (
            template.contains("col NOT LIKE 'snip%'") ||
            template.contains("NOT LIKE 'snip%'") ||
            template.contains("col not like 'snip%'") ||
            template.contains("not like 'snip%'")
        );
    }

    private boolean isDoesNotContainOperation(String template) {
        boolean result = template != null && (
            template.contains("col NOT LIKE '%snip%'") ||
            template.contains("NOT LIKE '%snip%'") ||
            template.contains("col not like '%snip%'") ||
            template.contains("not like '%snip%'")
        );
        if (result) {
            logger.debug("DOES NOT CONTAIN pattern matched for template: " + template);
        }
        return result;
    }

    private boolean isDoesNotEndWithOperation(String template) {
        return template != null && (
            template.contains("col NOT LIKE '%snip'") ||
            template.contains("NOT LIKE '%snip'") ||
            template.contains("col not like '%snip'") ||
            template.contains("not like '%snip'")
        );
    }

    private boolean isContainedInListOperation(String template, QuerySpecificDTO curr) {
        return template != null && (
            template.contains("col IN (snip)") ||
            template.contains("IN (snip)") ||
            template.contains("col in (snip)") ||
            template.contains("in (snip)") ||
            curr.getValues().size() > 1
        );
    }

    private boolean isBlankOperation(String template) {
        return template != null && (
            template.contains("(col IS NULL or col = '')") ||
            template.contains("(col is null or col = '')") ||
            template.contains("(col IS NULL OR col = '')") ||
            template.contains("(col is null OR col = '')") ||
            template.contains("col IS NULL") ||
            template.contains("col is null") ||
            template.contains("col = ''") ||
            template.contains("col = \"\"")
        );
    }

    private boolean isNotBlankOperation(String template) {
        return template != null && (
            template.contains("(col IS NOT NULL OR col != '')") ||
            template.contains("(col is not null or col != '')") ||
            template.contains("(col IS NOT NULL AND col != '')") ||
            template.contains("(col is not null and col != '')") ||
            template.contains("col IS NOT NULL") ||
            template.contains("col is not null") ||
            template.contains("col != ''") ||
            template.contains("col <> ''") ||
            template.contains("col != \"\"") ||
            template.contains("col <> \"\"")
        );
    }

}
