// LINT_TAG CB4E4D821BB3A2807DB1996A9628AF34FAD79A38FAF4FC4C94D0C3C1FA104FE4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.RiToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageResponseDTO;
import com.tiptech.tipqaservices.enums.ToolUpdateType;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ToolUsageService")
@Scope("singleton")
public class ToolUsageService {
        
    final static Logger logger = LogManager.getLogger(ToolUsageService.class);    

    @Autowired
    private DateUtils dateUtils;    
    
    @Autowired
    private ToolDAO toolDAO;
    
    @Autowired
    private IpToolUsageDAO ipToolUsageDAO;  
    
    @Autowired
    private RiToolUsageDAO riToolUsageDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GtTypeDOA gtTypeDao;

    public RecordToolUsageResponseDTO updateToolUsageIP(RecordToolUsageRequestDTO req) throws Exception {
        if (isNull(req)) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        req.setModule("IP");        
        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage(req.getBusinessUnit(), req.getModuleSn());  
        for(IpToolUsageDTO tool : toolUsageList){
            req.setToolNum(tool.getToolNum());
            req.setLoginid(tool.getLoginid());
            req.setDateUsed(tool.getDateUsed());
            req.setCritCode(tool.getCritCode());
            update(ToolUpdateType.Inspection, req, null);            
        }
        RecordToolUsageResponseDTO resp = new RecordToolUsageResponseDTO();
        resp.setIsMasterUdpated(req.getIsMasterUpdated());
        
        return resp;
    }

    public RecordToolUsageResponseDTO updateToolUsageRI(RecordToolUsageRequestDTO req) throws Exception {
        return updateToolUsageRI(req, null);
    }

    public RecordToolUsageResponseDTO updateToolUsageRI(RecordToolUsageRequestDTO req, Session session) throws Exception {
        req.setModule("RI");        
        List<RiToolUsageDTO> toolUsageList = riToolUsageDAO.getRiToolUsage(req.getBusinessUnit(), req.getModuleSn());  
        for(RiToolUsageDTO tool : toolUsageList){
            req.setToolNum(tool.getToolNum());
            req.setLoginid(tool.getLoginid());
            req.setDateUsed(tool.getDateUsed());
            req.setCritCode(tool.getCritCode());
            update(ToolUpdateType.Inspection, req, session);            
        }
        RecordToolUsageResponseDTO resp = new RecordToolUsageResponseDTO();
        resp.setIsMasterUdpated(req.getIsMasterUpdated());
        
        return resp;
    } 

    public RecordToolUsageResponseDTO updateToolUsageRI(RecordToolUsageRequestDTO req, Session session) throws Exception {
        req.setModule("RI");        
        List<RiToolUsageDTO> toolUsageList = riToolUsageDAO.getRiToolUsage(session, req.getBusinessUnit(), req.getModuleSn());  
        for(RiToolUsageDTO tool : toolUsageList){
            req.setToolNum(tool.getToolNum());
            req.setLoginid(tool.getLoginid());
            req.setDateUsed(tool.getDateUsed());
            req.setCritCode(tool.getCritCode());
            update(ToolUpdateType.Inspection, req, session);            
        }
        RecordToolUsageResponseDTO resp = new RecordToolUsageResponseDTO();
        resp.setIsMasterUdpated(req.getIsMasterUpdated());
        
        return resp;
    }

    public RecordToolUsageResponseDTO updateToolUsageGT(RecordToolUsageRequestDTO req) throws Exception {
        return null;
    }
    
    public RecordToolUsageResponseDTO updateToolUsageTransOutGT(RecordToolUsageRequestDTO req) throws Exception {
        return null;
    }
//
//    public RecordToolUsageResponseDTO updateToolUsageRI(RecordToolUsageRequestDTO req) throws Exception {
//        return null;
//    }

    public void updateToolUsageSN(RecordToolUsageRequestDTO req) throws Exception {
        if (isNull(req)) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        
        req.setModule("SN");
        update(ToolUpdateType.Inspection, req, null);            
    }
    
    //mob 11/6/2016 #32049
    public RecordToolUsageResponseDTO updateToolUsageWO(RecordToolUsageRequestDTO req) throws Exception {
        req.setModule("GT");        
        update(ToolUpdateType.Inspection, req, null);            
        RecordToolUsageResponseDTO resp = new RecordToolUsageResponseDTO();
        resp.setIsMasterUdpated(req.getIsMasterUpdated());
        return resp;
    }

    public GtMaster writeNewToolUsageList(ToolUpdateType updateType, List<GtMasterUsage> gtMasterUsageList) throws Exception {
        if (ListUtils.isListNullOrEmpty(gtMasterUsageList)) {
            throw new IllegalArgumentException("GTMasterUsageList is null or empty");
        }
        toolDAO.saveGtMaserUsageList(gtMasterUsageList);
        RecordToolUsageRequestDTO recordToolUsageRequestDTO = new RecordToolUsageRequestDTO();
        BeanUtils.copyProperties(gtMasterUsageList.get(0), recordToolUsageRequestDTO);
        return this.updateGtMasterAfterSavingTool(updateType, recordToolUsageRequestDTO, null);
    }

    public GtMaster update(ToolUpdateType updateType, RecordToolUsageRequestDTO req, Session session) throws Exception {
        if (isNull(req)) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        writeNewToolUsageRecord(req, session);
        return this.updateGtMasterAfterSavingTool(updateType, req, session);
    }


    public GtMaster updateGtMasterAfterSavingTool(ToolUpdateType updateType, RecordToolUsageRequestDTO req, Session session) throws Exception {
        List<String> businessUnits = session != null ?
                businessUnitService.getBusinessUnitList(req.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());

        GtMaster gtMaster = session != null ?
                toolDAO.getGtMaster(session, req.getToolNum(), req.getBusinessUnit(), null, null)
                : toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);

        GtPreventMaintenance gtPM = session != null ?
                toolDAO.getGtPM(session, req.getToolNum(), req.getBusinessUnit())
                :toolDAO.getGtPM(req.getToolNum(), req.getBusinessUnit());

        GtType gtType = null;
        if(!isNull(gtMaster)){
            gtType = session != null ?
                    gtTypeDao.getGtType(session, gtMaster.getGtype(), gtMaster.getBusinessUnit(), businessUnits)
                    : gtTypeDao.getGtType(gtMaster.getGtype(), gtMaster.getBusinessUnit(), businessUnits);
        }
        String calculateToolUsage = "";
        if(!isNull(gtType)){
            calculateToolUsage = gtType.getCalculateToolUsage();
        }
        if(((updateType == ToolUpdateType.Inspection) && ("I".equalsIgnoreCase(calculateToolUsage) || "B".equalsIgnoreCase(calculateToolUsage))) ||
                ((updateType == ToolUpdateType.Tool) && ("T".equalsIgnoreCase(calculateToolUsage) || "B".equalsIgnoreCase(calculateToolUsage)))  ||
                (updateType == ToolUpdateType.CalibrationInfo) || (updateType == ToolUpdateType.PMInfo)){
            if(!isNull(gtMaster) && !req.getPMInfo()){
                updateGtMaster(gtMaster, req, session);
            }
            if(!isNull(gtPM)){
                updateGtPM(gtPM, req, session);
            }
        }
        return gtMaster;
    }
    
    private void writeNewToolUsageRecord(RecordToolUsageRequestDTO req, Session session) throws Exception{
        if (isNull(req)) {
            throw new IllegalArgumentException(objToString(req,RecordToolUsageRequestDTO.class));
        }
        GtMasterUsage gtMasterUsage = new GtMasterUsage();
        logger.debug("Tool usage to be recorded is : "+req);
        if (!isNull(req.getModuleSn())) {
            gtMasterUsage.setModuleSn(req.getModuleSn());
        }
        
        gtMasterUsage.setModule(req.getModule());
        gtMasterUsage.setToolNum(req.getToolNum());
        gtMasterUsage.setReceiverNum(req.getReceiverNum());
        gtMasterUsage.setPartNumber(req.getPartNumber());
        
        if (!isNull(req.getDateUsed())) {
            gtMasterUsage.setDateUsed(req.getDateUsed());
        } else {
            gtMasterUsage.setDateUsed(dateUtils.getCurrentSQLDate());
        }
        
        gtMasterUsage.setLoginid(req.getLoginid());
        gtMasterUsage.setCritCode(req.getCritCode());
        gtMasterUsage.setBusinessUnit(req.getBusinessUnit());
        gtMasterUsage.setWorkOrder(req.getWorkOrder());
        gtMasterUsage.setOperation(req.getOperation());
        gtMasterUsage.setStepOrder(req.getStepOrder());
        gtMasterUsage.setStepOrderSub(req.getStepOrderSub());
        gtMasterUsage.setProject(req.getProject());
        gtMasterUsage.setFactoryCode(req.getFactoryCode());
        gtMasterUsage.setLocateCode(req.getLocationCode());
        gtMasterUsage.setWorkCenter(req.getWorkCenter());
        gtMasterUsage.setDeptNumber(req.getDeptNumber());
        gtMasterUsage.setContract(req.getContract());
        gtMasterUsage.setProgramCode(req.getProgramCode());
        gtMasterUsage.setSnAssetCustomDataPk(req.getSnAssetCustomDataPk());
        if (session != null) {
            toolDAO.saveGtMasterUsage(session, gtMasterUsage);
        } else {
            toolDAO.saveGtMasterUsage(gtMasterUsage);
        }

    }
    
    private void updateGtMaster(GtMaster gtMaster, RecordToolUsageRequestDTO req, Session session) throws Exception {
        if (isNull(gtMaster)) {
            throw new IllegalArgumentException(objToString(gtMaster, GtMaster.class));
        }
        if (isNull(req) || isNull(req.getGtCalibrationInfo()) || isNull(req.getRequiresRevUpdate())) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        if(req.getRequiresRevUpdate()) {
            long rev = gtMaster.getToolNumRev() != null ? gtMaster.getToolNumRev() : 0L;
            gtMaster.setToolNumRev(rev + 1L);
        }
        if("Uses".equalsIgnoreCase(gtMaster.getFrequencyType())) {
            if (req.getGtCalibrationInfo()) {
                gtMaster.setCalDueDate(null);
            } else {
                long calUses = gtMaster.getCalUses() != null ? gtMaster.getCalUses() : 0L;
                gtMaster.setCalUses(calUses + 1L);
                long totalNumUses = gtMaster.getTotalNumUses() != null ? gtMaster.getTotalNumUses() : 0L;
                gtMaster.setTotalNumUses(totalNumUses + 1L);
                if (gtMaster.getCalUses() != null && gtMaster.getFrequency() != null) {
                    if (gtMaster.getCalUses() >= gtMaster.getFrequency()) {   //NOPMD
                        gtMaster.setCalDueDate(currentDBDate);
                    }
                }
            }
        }
        gtMaster.setDateModified(currentDBDate);
        if(!isNullorEmpty(req.getWhoModified())) {
            gtMaster.setWhoModified(req.getWhoModified());            
        }
        if(session != null) {
            toolDAO.saveGtMaster(session, gtMaster);
        } else {
            toolDAO.saveGtMaster(gtMaster);
        }
        req.setIsMasterUpdated(Boolean.TRUE);
    }
    
    private void updateGtPM(GtPreventMaintenance gtPM, RecordToolUsageRequestDTO req, Session session) throws Exception {
        if (isNull(gtPM)) {
            throw new IllegalArgumentException(objToString(gtPM, GtPreventMaintenance.class));
        }
        if (isNull(req) || isNull(req.getPMInfo())) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        if("Uses".equalsIgnoreCase(gtPM.getPmType())) {
            if (req.getPMInfo()) {
                gtPM.setPmDueDate(null);
                gtPM.setPmCalUses(0L);
            } else {
                long totalNumUses = gtPM.getPmTotalNumUses() != null ? gtPM.getPmTotalNumUses() : 0L;
                gtPM.setPmTotalNumUses(totalNumUses + 1L);
                long calUses = gtPM.getPmCalUses() != null ? gtPM.getPmCalUses() : 0L;
                gtPM.setPmCalUses(calUses + 1L);
                long frequency = gtPM.getPmFrequency() != null ? gtPM.getPmFrequency() : 0L;
                if (gtPM.getPmCalUses() >= frequency) {
                    gtPM.setPmDueDate(currentDBDate);
                } else {
                    gtPM.setPmDueDate(gtPM.getNextPmDate());
                }
            }
        }
        gtPM.setDateModified(currentDBDate);
        if(!isNullorEmpty(req.getWhoModified())) {
            gtPM.setWhoModified(req.getWhoModified());            
        }
        if(session != null) {
            toolDAO.saveOrUpdate(session, gtPM);
        } else {
            toolDAO.saveGtPM(gtPM);
        }
    }

    public GtMaster updateGtMasterAfterDeletingTool(ToolUpdateType updateType, RecordToolUsageRequestDTO req, Session session) throws Exception {
        List<String> businessUnits = session != null ?
                businessUnitService.getBusinessUnitList(req.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());

        GtMaster gtMaster = session != null ?
                toolDAO.getGtMaster(session, req.getToolNum(), req.getBusinessUnit(), null, null)
                : toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);

        GtPreventMaintenance gtPM = session != null ?
                toolDAO.getGtPM(session, req.getToolNum(), req.getBusinessUnit())
                :toolDAO.getGtPM(req.getToolNum(), req.getBusinessUnit());

        GtType gtType = null;
        if(!isNull(gtMaster)){
            gtType = session != null ?
                    gtTypeDao.getGtType(session, gtMaster.getGtype(), gtMaster.getBusinessUnit(), businessUnits)
                    : gtTypeDao.getGtType(gtMaster.getGtype(), gtMaster.getBusinessUnit(), businessUnits);
        }
        String calculateToolUsage = "";
        if(!isNull(gtType)){
            calculateToolUsage = gtType.getCalculateToolUsage();
        }
        if(((updateType == ToolUpdateType.Inspection) && ("I".equalsIgnoreCase(calculateToolUsage) || "B".equalsIgnoreCase(calculateToolUsage))) ||
                ((updateType == ToolUpdateType.Tool) && ("T".equalsIgnoreCase(calculateToolUsage) || "B".equalsIgnoreCase(calculateToolUsage)))  ||
                (updateType == ToolUpdateType.CalibrationInfo) || (updateType == ToolUpdateType.PMInfo)){
            if(!isNull(gtMaster) && !req.getPMInfo()){
                updateGTMasterUponReversingOperationStep(gtMaster, req, session);
            }
            if(!isNull(gtPM)){
                updateGtPMUponReversingOperationStep(gtPM, req, session);
            }
        }
        return gtMaster;
    }

    private void updateGtPMUponReversingOperationStep(GtPreventMaintenance gtPM, RecordToolUsageRequestDTO req, Session session) throws Exception {
        if (isNull(gtPM)) {
            throw new IllegalArgumentException(objToString(gtPM, GtPreventMaintenance.class));
        }
        if (isNull(req) || isNull(req.getPMInfo())) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        if("Uses".equalsIgnoreCase(gtPM.getPmType())) {
            long totalNumUses = gtPM.getPmTotalNumUses() != null ? gtPM.getPmTotalNumUses() - 1L : 0L;
            gtPM.setPmTotalNumUses(totalNumUses);
            long calUses = gtPM.getPmCalUses() != null ? gtPM.getPmCalUses() - 1L : 0L;
            gtPM.setPmCalUses(calUses);
            long frequency = gtPM.getPmFrequency() != null ? gtPM.getPmFrequency() : 0L;
            if(gtPM.getPmCalUses() < frequency){
                if (gtPM.getPmDueDate() != null) {
                    gtPM.setEscPmDate(null);
                    gtPM.setEscPmLoginid(null);
                }
                gtPM.setPmDueDate(null);
            }
        }
        gtPM.setDateModified(currentDBDate);
        if(!isNullorEmpty(req.getWhoModified())) {
            gtPM.setWhoModified(req.getWhoModified());
        }
        if(session != null) {
            toolDAO.saveOrUpdate(session, gtPM);
        } else {
            toolDAO.saveGtPM(gtPM);
        }
    }

    private void updateGTMasterUponReversingOperationStep(GtMaster gtMaster, RecordToolUsageRequestDTO req, Session session) throws Exception {
        if (isNull(gtMaster)) {
            throw new IllegalArgumentException(objToString(gtMaster, GtMaster.class));
        }
        if (isNull(req) || isNull(req.getGtCalibrationInfo()) || isNull(req.getRequiresRevUpdate())) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        if(req.getRequiresRevUpdate()) {
            long rev = gtMaster.getToolNumRev() != null ? gtMaster.getToolNumRev() : 0L;
            gtMaster.setToolNumRev(rev + 1L);
        }
        if("Uses".equalsIgnoreCase(gtMaster.getFrequencyType())) {
            long calUses = gtMaster.getCalUses() != null ? gtMaster.getCalUses() - 1L : 0L;
            gtMaster.setCalUses(calUses);
            long totalNumUses = gtMaster.getTotalNumUses() != null ? gtMaster.getTotalNumUses() - 1L : 0L;
            gtMaster.setTotalNumUses(totalNumUses);
            if (gtMaster.getCalUses() != null && gtMaster.getFrequency() != null && gtMaster.getCalUses() < gtMaster.getFrequency()) {
                if (gtMaster.getCalDueDate() != null) {
                    gtMaster.setEscCalibDate(null);
                    gtMaster.setEscCalibLoginid(null);
                }
                gtMaster.setCalDueDate(null);
            }
        }
        gtMaster.setDateModified(currentDBDate);
        if(!isNullorEmpty(req.getWhoModified())) {
            gtMaster.setWhoModified(req.getWhoModified());
        }
        if(session != null) {
            toolDAO.saveGtMaster(session, gtMaster);
        } else {
            toolDAO.saveGtMaster(gtMaster);
        }
        req.setIsMasterUpdated(Boolean.TRUE);
    }
}
