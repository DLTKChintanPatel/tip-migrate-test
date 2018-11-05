// LINT_TAG DF2B01BBB60609E076D93705ECEBC4C5A0C37F0DC7C49E81FC675521018B6DC4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiAuxIdentInfoDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import com.tiptech.tipqaservices.dto.ReceivingInspectionRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "ReceivingInspectionService")
@Scope("singleton")
public class ReceivingInspectionService {

    final static Logger logger = LogManager.getLogger(ReceivingInspectionService.class);

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private UserInfo userInfo;

    private void altRejDoc(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("RI_RECORD.ARD_NUMBER");
        columns.add("RI_TRANSACT.ARD_NUMBER");
        String key = "QBRIardNumber";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    private void critType(StringBuilder sql, QuerySpecificDTO curr) {
        List vals = curr.getValues();
        String temp = vals.get(0).toString();
        switch(temp) {
            case "C":
                sql.append("RI_RESULT.CRIT_TYPE IN ('C','I','P','Q','X')");
                break;
            case "S":
                sql.append("RI_RESULT.CRIT_TYPE IN ('S', 'D')");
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

    private void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_ALT_REJECT_DOC":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_TRANSACT ")) {
                        String join = "LEFT JOIN RI_TRANSACT ON RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    private void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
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
                case "SHAND_ALT_REJECT_DOC":
                    sql.append("(");
                    altRejDoc(sql, curr, qOptions.getLists());
                    sql.append(")");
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
                    if("AND".equals(curr.getRelation())) {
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

    public RIListResponseDTO queryRiList(QueryRequestDTO req) throws Throwable {
        RIListResponseDTO response = new RIListResponseDTO();
        String skippable = req.getSkippable();

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        String cond = projectAccess.createProjectSQL("RI_RECORD.WDS_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        // handle checkbox options
        StringBuilder insp = new StringBuilder(128);
        StringBuilder inspSrc = new StringBuilder(128);
        if(req.getWaitingInspection() || req.getStartedInspection() || req.getCompletedInspection()) {
            List<String> inspList = new ArrayList<>();
            if(req.getWaitingInspection()) {
                inspList.add("'W'");
            }
            if(req.getStartedInspection()) {
                inspList.add("'S'");
            }
            if(req.getCompletedInspection()) {
                inspList.add("'C'");
            }

            insp.append("(RI_RECORD.INSP_ORIGIN IN ('R', 'I') AND RI_RECORD.INSP_STATUS ");
            if(inspList.size() > 1) {
                insp.append("IN (");
                boolean first = true;
                for(String item : inspList) {
                    if(!first) {
                        insp.append(", ");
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
        if(req.getWaitingSourceInspection() || req.getStartedSourceInspection() || req.getCompletedSourceInspection()) {
            List<String> inspList = new ArrayList<>();
            if(req.getWaitingSourceInspection()) {
                inspList.add("'W'");
            }
            if(req.getStartedSourceInspection()) {
                inspList.add("'S'");
            }
            if(req.getCompletedSourceInspection()) {
                inspList.add("'C'");
            }

            inspSrc.append("(RI_RECORD.INSP_ORIGIN = 'S' AND RI_RECORD.INSP_STATUS ");
            if(inspList.size() > 1) {
                inspSrc.append("IN (");
                boolean first = true;
                for(String item : inspList) {
                    if(!first) {
                        inspSrc.append(", ");
                    }
                    inspSrc.append(item);
                }
                inspSrc.append(")");
            } else {
                inspSrc.append("= ");
                inspSrc.append(inspList.get(0));
            }
            inspSrc.append(")");
        }
        if(insp.length() > 0 || inspSrc.length() > 0) {
            StringBuilder sb = new StringBuilder(256);
            sb.append(" AND ");
            if(insp.length() > 0 && inspSrc.length() > 0) {
                sb.append("( ");
                sb.append(insp);
                sb.append(" OR ");
                sb.append(inspSrc);
                sb.append(" )");
            } else if(insp.length() > 0) {
                sb.append(insp);
            } else {
                sb.append(inspSrc);
            }
            qOptions.getCriteria().add(sb.toString());
        }

        List<ReceivingInspectionRecordDTO> tlist = receivingDAO.queryRiList(buList, qOptions);

        List<ReceivingInspectionRecordDTO> reslist = new ArrayList<>();
        for(ReceivingInspectionRecordDTO rec : tlist) {
            if(skippable != null && !skippable.equals(rec.getSkippable())) {
                continue;
            }
            if(!exportLicenseSvc.exportRestricted(rec.getPartNumber(), "", Boolean.TRUE)) {
                reslist.add(rec);
            }
        }

        response.setRiRecords(reslist);

        return response;
    }
    
    public RIIdentificationRecordDTO getRiIdentificationRecord(SiIdentificationRequestDTO req) {
        RIIdentificationRecordDTO response = new RIIdentificationRecordDTO();
        
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        
        RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getRisn(), null);
        
        RiAuxIdentInfoDTO aux = receivingDAO.getRiRecordAuxInfo(buList, req.getRisn());
        
        response.setRiRecord(riRecord);
        
        response.setContractHeader(aux.getContractHeader());
        response.setContractLineItem(aux.getContractLineItem());
        response.setPartDesc(aux.getPartDesc());
        response.setPartCriticalityDesc(aux.getPartCriticalityDesc());
        response.setPartIsOnHold(aux.getPartIsOnHold());
        response.setPriorityRating(aux.getPriorityRating());
        response.setVname(aux.getVname());
                
        return response;
    }

    public List<ReceivingInspectionDTO> getReceivingInspectionRecords(ReceivingInspectionRequestDTO dto) throws Exception {
        if(isNull(dto) || isNull(dto.getActivateSupplierBySiteCode())) {
            throw new IllegalArgumentException(objToString(dto, ReceivingInspectionRequestDTO.class));
        }
        String businessUnit = null;
        String supplier = null;
        String supplierSite = null;
        businessUnit = dto.getBusinessUnit();
        supplier = dto.getRestrictSupplier();
        supplierSite = dto.getRestrictSupplierSite();
        RecordStatus recordStatus = dto.getRecordStatus();
        Boolean activateSupplierBySiteCode = dto.getActivateSupplierBySiteCode().equals("T");

        List<RiRecord> receivingInspection = receivingDAO.getReceivingInspections(
                supplier,
                businessUnit,
                activateSupplierBySiteCode,
                supplierSite,
                recordStatus);
        List<ReceivingInspectionDTO> receivingInspectionDTOList = new ArrayList(receivingInspection.size());
        for(RiRecord rirecord : receivingInspection) {
            if(!exportLicenseSvc.exportRestricted(rirecord.getPartNumber(), "", true)) {
                ReceivingInspectionDTO receivingInspectionDTO = new ReceivingInspectionDTO();
                BeanUtils.copyProperties(receivingInspectionDTO, rirecord);
                receivingInspectionDTOList.add(receivingInspectionDTO);
            }
        }
        return receivingInspectionDTOList;
    }

    private String getLocalMemoText(String businessUnit, Long notesMtsn) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setBusinessUnit(businessUnit);
        memoReq.setModuleType("RI");
        memoReq.setrStatus("A");
        memoReq.setMtsn(notesMtsn);
        MemoResponseDTO memoText = memoService.getMemoText(memoReq, businessUnit);
        return memoText.getText();
    }

    public PoClauseDetailResponseDTO getPoClauseDetailList(PoClauseDetailRequestDTO req) {
        PoClauseDetailResponseDTO response = new PoClauseDetailResponseDTO();
        RiPoLineItem poRecord = receivingDAO.getPoRecord(req.getBusinessUnit(), req.getPoNumber(), req.getReleaseNum(), req.getPoLine());

        response.setPoLineMtsn(poRecord.getPurchNotesMtsn());
        response.setPoLineMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchNotesMtsn()));
        response.setPoLineAttachGrp(poRecord.getAttachmentGrp());

        response.setPoHeaderMtsn(poRecord.getPurchHeaderNotesMtsn());
        response.setPoHeaderMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchHeaderNotesMtsn()));

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<PoClauseDetailDTO> poClauseDetailList = receivingDAO.getPoClauseDetailList(businessUnits, req);
        PoClauseDetailDTO poClauseDetail;
        for(int i = 0; i < poClauseDetailList.size(); i++) {
            poClauseDetail = poClauseDetailList.get(i);
            poClauseDetail.setClauseMemoText(getLocalMemoText(poClauseDetail.getBusinessUnit(), poClauseDetail.getClauseMtsn()));
        }
        response.setPoClauseDetailList(poClauseDetailList);
        receivingDAO.updatePoDetailViewed(req.getBusinessUnit(), req.getRisn());
        return response;
    }

}
