// LINT_TAG AD66FBD08A76E765C7933F7758661DC6A1F0259A118DCBCDF3753560951A822F
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.NcCauseCodePortableParametersDTO;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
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
import org.apache.commons.lang.StringUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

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
    private UtilDAO utilDAO;
    
    @Autowired
    private ProjectAccess projectAccess;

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

    private void specialHandlingJoins(QueryOptionsDTO qOptions) {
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
                case "SHAND_NDATE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NONCONFORM_HIST ")) {
                        String join = "LEFT JOIN NONCONFORM_HIST ON NONCONFORM_HIST.NCSN = NONCONFORM.NCSN AND NONCONFORM_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_TASK_PLAN_HIST ")) {
                        String join = "LEFT JOIN NC_TASK_PLAN_HIST ON NC_TASK_PLAN_HIST.NCSN = NONCONFORM.NCSN AND NC_TASK_PLAN_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_HIST ")) {
                        String join = "LEFT JOIN NCLINE_HIST ON NCLINE_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D_HIST ")) {
                        String join = "LEFT JOIN NCLINE_D_HIST ON NCLINE_D_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_D_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C_HIST ")) {
                        String join = "LEFT JOIN NCLINE_C_HIST ON NCLINE_C_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_C_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_CLS_HIST ")) {
                        String join = "LEFT JOIN NCLINE_CLS_HIST ON NCLINE_CLS_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_CLS_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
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
                case "SHAND_WHO_MODIFIED":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NONCONFORM_HIST ")) {
                        String join = "LEFT JOIN NONCONFORM_HIST ON NONCONFORM_HIST.NCSN = NONCONFORM.NCSN AND NONCONFORM_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_TASK_PLAN_HIST ")) {
                        String join = "LEFT JOIN NC_TASK_PLAN_HIST ON NC_TASK_PLAN_HIST.NCSN = NONCONFORM.NCSN AND NC_TASK_PLAN_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_HIST ")) {
                        String join = "LEFT JOIN NCLINE_HIST ON NCLINE_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D_HIST ")) {
                        String join = "LEFT JOIN NCLINE_D_HIST ON NCLINE_D_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_D_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C_HIST ")) {
                        String join = "LEFT JOIN NCLINE_C_HIST ON NCLINE_C_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_C_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_CLS_HIST ")) {
                        String join = "LEFT JOIN NCLINE_CLS_HIST ON NCLINE_CLS_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_CLS_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT";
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
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NC_MULTIPLE_WORK_ORDERS ")) {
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
                        String join = "LEFT JOIN NC_MEMO_TEXT NC_MEMO_TEXT ON " +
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
                                " OR NONCONFORM.PHYS_ACCOUNT_MTSN = NC_MEMO_TEXT.MTSN) ";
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
    
    private void auditDateMod(StringBuilder sql, QuerySpecificDTO curr, Map<String, Date> dates) throws Throwable {
        List<String> columns = new ArrayList<>();
        columns.add("NONCONFORM_HIST.DATE_MODIFIED");
        columns.add("NC_TASK_PLAN_HIST.DATE_MODIFIED");
        columns.add("NCLINE_HIST.NDATE");
        columns.add("NCLINE_D_HIST.NDATE");
        columns.add("NCLINE_C_HIST.NDATE");
        columns.add("NCLINE_CLS_HIST.NDATE");
        String template = curr.getOp().getTemplate();
        List vals = curr.getValues();
        Date today = DateUtils.truncate(utilDAO.getCurrentUTCDate(), java.util.Calendar.DAY_OF_MONTH);

        List<String> dateres = new ArrayList<>();
        if (!isNull(vals) && !vals.isEmpty()) {
            dateres = queryService.processDate(dates, curr.getOp(), vals, today, "QBNCdateMod", 0 );
        }
        //
        String temp = "";
        String temp2 = "";
        switch ( dateres.size() ) {
            case 2:
                temp2 = dateres.get(1);
            case 1:
                temp = dateres.get(0);
            default:
                break;
        }
        //
        boolean isFirst = true;
        for(String col : columns) {
            String crit = template.replace("col", col);
            crit = crit.replace("snip2", temp2);
            crit = crit.replace("snip", temp);
            if(!isFirst) {
                sql.append("\n OR ");
            }
            sql.append("(").append(crit).append(")");
            isFirst = false;
        }
    }
    
    private void auditWhoMod(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("NONCONFORM_HIST.WHO_MODIFIED");
        columns.add("NC_TASK_PLAN_HIST.WHO_MODIFIED");
        columns.add("NCLINE_HIST.LOGINID");
        columns.add("NCLINE_D_HIST.LOGINID");
        columns.add("NCLINE_C_HIST.LOGINID");
        columns.add("NCLINE_CLS_HIST.LOGINID");
        String key = "QBNCauditWhoMod";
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
        columns.add("NC_MULTIPLE_WORK_ORDERS.WORK_ORDER");
        String key = "QBNCworkOrder";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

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
                case "SHAND_NDATE":
                    sql.append("(");
                    auditDateMod(sql, curr, qOptions.getDates());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_REF_DESIGNATOR":
                    sql.append("(");
                    refDesignator(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_WHO_MODIFIED":
                    sql.append("(");
                    auditWhoMod(sql, curr, qOptions.getLists());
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
                    sql.append("NC_MEMO_TEXT.MEMO_TEXT LIKE " + StringHelper.stringToSQLString("%" + curr.getValues().get(0).toString() + "%"));
//                    if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
//                        sql.append("CATSEARCH(NC_MEMO_TEXT.MEMO_TEXT, " + StringHelper.stringToSQLString(curr.getValues().get(0).toString()) + ")");
//                    } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
//                        sql.append("CONTAINS(NC_MEMO_TEXT.MEMO_TEXT, " + StringHelper.stringToSQLString(curr.getValues().get(0).toString()) + ")");
//                    } else {
//                        sql.append("1 = 1");
//                    }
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

    private NcSQMListResponseDTO queryList(QueryOptionsDTO qOptions, Boolean ignoreSupplierRestriction, Boolean showLine, Boolean showTrace, Boolean limitToLevelOne) throws Throwable {
        logger.debug("queryList start: " + Long.toString(System.currentTimeMillis()));
        
        if(!isNull(ignoreSupplierRestriction)) {}

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }
        
        NcSQMListResponseDTO response = new NcSQMListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypesToView = allowDenyMap.get("NCTypesView");
        List<String> ncTypesToEdit = allowDenyMap.get("NCTypesEdit");

        logger.debug("queryList showLine: " + Long.toString(System.currentTimeMillis()));
        
        // handle showLine
        if(showLine != null && showLine) {
            addShowLineJoins(qOptions);
            // handle showTrace
            if(showTrace != null && showTrace) {
                addShowTrace(qOptions);
                addShowTraceJoins(qOptions);
            }
            addShowLine(qOptions);
        }
        
        if(limitToLevelOne != null && limitToLevelOne == true) {
            qOptions.getCriteria().add(" AND NONCONFORM.NC_FAIL_CHAIN_LVL = 1 ");
        }

        logger.debug("queryList special: " + Long.toString(System.currentTimeMillis()));
        
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }
        
        //Project Access
        String cond = projectAccess.createProjectSQL("NONCONFORM.NC_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        List<NcSQMListDTO> tempNcRecords = nonconformanceListDAO.getListNc(userInfo.getSuppliers(),
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, ncTypesToView, qOptions,
                maxplus);
        if (!tempNcRecords.isEmpty() && max > 0 && tempNcRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        List<NcSQMListDTO> ncRecords = new ArrayList<>();

        //Filtering with export license
        logger.debug("queryList exportLicense: " + Long.toString(System.currentTimeMillis()));
        
        List<ExportItemDTO<NcSQMListDTO>> expitems = new ArrayList<>();
        
        for(NcSQMListDTO ncRecord : tempNcRecords) {
            expitems.add(new ExportItemDTO<>(ncRecord.getNcPartNumber(), ncRecord.getProprietary(), ncRecord.getCountryCode(), ncRecord));
        }
        
        List<NcSQMListDTO> ncRecordsWithCauseCode = exportLicenseSvc.filterExportUnrestricted(expitems);
       
//        List<NcSQMListDTO> ncRecordsWithCauseCode = new ArrayList<>();
//
//        for(NcSQMListDTO ncRecord : tempNcRecords) {
//            if(!exportLicenseSvc.exportRestricted(ncRecord.getNcPartNumber(), "", true)) {
//                ncRecordsWithCauseCode.add(ncRecord);
//            }
//        }

        //Filter those which doesn't have cause code
        logger.debug("queryList causeCode: " + Long.toString(System.currentTimeMillis()));
        if(isNullorEmpty(userInfo.getRestrictSupplier())){
            ncRecords = ncRecordsWithCauseCode;
        }
        else{
            List<Long> ncsnList = ncRecordsWithCauseCode.stream()
                    .map(NcSQMListDTO::getNcsn)
                    .collect(Collectors.toList());
            List<NcCauseCodePortableParametersDTO> causeCodeParamsList = nonconformanceListDAO.getCauseCodePortableParametersByNcsnList(
                    ncsnList, userInfo.getBusinessUnit());

            for(NcSQMListDTO ncRecord : ncRecordsWithCauseCode){
                boolean hasSite = utilService.hasSupplierSiteCodeAccess(ncRecord.getNcSupplier(), ncRecord.getSiteCode());
                if(!hasSite) {
                    continue;
                }
                if(userInfo.getLoginId().equals(ncRecord.getNcWhoResp())) {
                    ncRecords.add(ncRecord);
                } else {
                    List<NcCauseCodePortableParametersDTO> causeCodeParamsForNcsn = new ArrayList<>();

                    if (!isNull(causeCodeParamsList) && !causeCodeParamsList.isEmpty()) {
                        if ("T".equals(ncRecord.getTypeSrRate())) {
                            causeCodeParamsForNcsn = causeCodeParamsList.stream().filter(param ->
                                    param.getNcsn() == ncRecord.getNcsn() &&
                                        param.getTabCode().equals(ncRecord.getSrCauseCodeUsedFromTab())
                            ).collect(Collectors.toList());
                        } else {
                            causeCodeParamsForNcsn = causeCodeParamsList.stream().filter(param ->
                                    param.getNcsn() == ncRecord.getNcsn()).collect(Collectors.toList());
                        }
                    }

                    if ((!causeCodeParamsForNcsn.isEmpty()
                            && causeCodeParamsForNcsn.stream().noneMatch(param -> "F".equals(param.getAllowPortableView()) && "F".equals(param.getChargeV())))
                            || (causeCodeParamsForNcsn.isEmpty() && "T".equals(ncRecord.getAllowPortalViewWoCause()))) {
                        ncRecords.add(ncRecord);
                    }
                }

            }
        }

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
            }else{
                ncRecord.setIsNcViewOnly(Boolean.FALSE);
            }
        }
       
        //Set Pwadmin object for CA in response
        logger.debug("queryList pwAdmin: " + Long.toString(System.currentTimeMillis()));
        
        NcPwadmin ncPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), NcPwadmin.class);
        response.setNcPwadmin(ncPwAdmin);

        while (max > 0 && ncRecords.size() > max) {
            ncRecords.remove(max);
        }

        response.setNcList(ncRecords); 
        logger.debug("queryList done: " + Long.toString(System.currentTimeMillis()));
        
        return response;
    }
    
    public NcSQMListResponseDTO queryListNc(QueryRequestDTO request) throws Throwable {
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        return queryList(qOptions, request.getIgnoreSupplierRestriction(), request.getShowLine(), request.getShowTrace(), request.getLimitToLevelOne());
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

        List<NcVoidDTO> list = nonconformanceListDAO.getNcVoidData(businessUnitList, qOptions);

        response.setList(list);

        return response;

    }

    // TODO Remove
    public NcSQMListResponseDTO getListNc() throws Throwable {
        QueryOptionsDTO qOptions = new QueryOptionsDTO();
        return queryList(qOptions, false, false, false, null);
    }
}
