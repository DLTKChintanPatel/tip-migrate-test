// LINT_TAG 65C18FFDA2A060FA38F6D102AB6E9EF473569A35F2383839241FCFCD399118AD
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GAgeHours;
import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFactoryOperationRel;
import com.tiptech.tipqadatamodel.domain.GFctryDfctRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.NcProLog;
import com.tiptech.tipqadatamodel.domain.NcProgramToLogin;
import com.tiptech.tipqadatamodel.domain.NcStdDspToFct;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ContractLocationRelDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DayOfWeekRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectFactoryRelDTO;
import com.tiptech.tipqadatamodel.dto.DefectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationDefectRelDTO;
import com.tiptech.tipqadatamodel.dto.FactoryDisposionCommentRelDTO;
import com.tiptech.tipqadatamodel.dto.FactoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FactoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryOperationDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryOperationRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralDefectDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralDefectLocationDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralFactoryDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProcessDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProgramDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProjectDataDTO;
import com.tiptech.tipqadatamodel.dto.NcListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTaskCodeTemplateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTaskCodeTemplatelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessToDefectRelDTO;
import com.tiptech.tipqadatamodel.dto.ProgramLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.ProgramProjectRelDTO;
import com.tiptech.tipqadatamodel.dto.ProjectLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.ProjectProgramRelDTO;
import com.tiptech.tipqadatamodel.dto.SaveNcTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateLowerDTO;
import com.tiptech.tipqadatamodel.dto.TemplateNameListResponseDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ContractListRequestDTO;
import com.tiptech.tipqaservices.dto.ContractListResponseDTO;
import com.tiptech.tipqaservices.dto.ContractLocationDataResponseDTO;
import com.tiptech.tipqaservices.dto.ContractLocationRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ContractLocationRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ContractProgramDataResponseDTO;
import com.tiptech.tipqaservices.dto.DayOfWeekDataResponseDTO;
import com.tiptech.tipqaservices.dto.DefectFactoryDataResponseDTO;
import com.tiptech.tipqaservices.dto.DefectFactoryRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DefectFactoryRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.DefectLocationDefectDataResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationDefectRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DefectLocationDefectRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.DefectLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.DefectLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteDayOfWeekRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.FactoryDefectDataResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryDispCommentlRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryDispositionCommentDataResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryDispositionCommentRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryOperationRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryOperationRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformListResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessDefectDataResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessDefectRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessDefectRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessListRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessListResponseDTO;
import com.tiptech.tipqaservices.dto.ProgramListRequestDTO;
import com.tiptech.tipqaservices.dto.ProgramListResponseDTO;
import com.tiptech.tipqaservices.dto.ProgramNcrApprovalDataResponseDTO;
import com.tiptech.tipqaservices.dto.ProgramNcrApprovalRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ProgramNcrApprovalRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ProgramProjectDataResponseDTO;
import com.tiptech.tipqaservices.dto.ProgramProjectRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ProgramProjectRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ProjectListRequestDTO;
import com.tiptech.tipqaservices.dto.ProjectListResponseDTO;
import com.tiptech.tipqaservices.dto.ProjectNcrApprovalDataResponseDTO;
import com.tiptech.tipqaservices.dto.ProjectNcrApprovalRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ProjectNcrApprovalRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ProjectProgramDataResponseDTO;
import com.tiptech.tipqaservices.dto.ProjectProgramRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ProjectProgramRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDayOfWeekRequestDTO;
import com.tiptech.tipqaservices.dto.SaveEscalationDataRequestDTO;
import com.tiptech.tipqaservices.dto.TemplateNameListRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@Service(value = "NonconformanceGeneralService")
@Scope("singleton")
public class NonconformanceGeneralService extends BaseDAO {

    final static Logger logger = LogManager.getLogger(NonconformanceGeneralService.class);

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    public ContractListResponseDTO getContractList(ContractListRequestDTO request) {
        ContractListResponseDTO response = new ContractListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralContractDataDTO> contractList = nonconformanceGeneralDAO.getContractList(request.getContract(), businessUnits);
        response.setContractList(contractList);

        return response;
    }

    public ContractLocationDataResponseDTO getContractLocationData(ContractListRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();
        List<ContractLocationRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GContractLocationRel> contractLocationData = nonconformanceGeneralDAO.getContractLocationData(request.getContract(), businessUnits);

        for (int i = 0; i < contractLocationData.size(); i++) {
            ContractLocationRelDTO obj = new ContractLocationRelDTO();
            GLocationCodes locationCodeData = nonconformanceGeneralDAO.getLocationCodeData(contractLocationData.get(i).getLocateCode(), contractLocationData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(contractLocationData.get(i), obj);
            obj.setLocateCodeDesc(locationCodeData.getLocateCodeDesc());
            res.add(obj);
        }
        response.setContractLocationData(res);

        return response;
    }

    public ContractLocationDataResponseDTO saveUpdateContractLocationData(ContractLocationRelSaveRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GContractLocationRel locRel : request.getgContractLocationRel()) {
                GLocationCodes locationCodeData = nonconformanceGeneralDAO.getActiveLocationCodeData(locRel.getLocateCode(), businessUnits);
                if (!isNull(locationCodeData)) {
                    // need to check for existing relation
                    List<GContractLocationRel> duplicateCheck =  nonconformanceGeneralDAO.validateContractLocationData(session, locRel.getContract(), locRel.getLocateCode(), locRel.getGContractLocationRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, locRel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST");
                        break;
                    }
                    locRel.setOrigBusinessUnit(locationCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, locRel);
                } else {
                    response.setMessage("ENTER_VALID_LOCATION_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }
        
        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        contractListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        contractListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getContractLocationData(contractListRequestDTO);
        return response;
    }

    public ContractLocationDataResponseDTO deleteContractToLocationCode(ContractLocationRelDeleteRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();

        nonconformanceGeneralDAO.deleteContractLocationData(request.getGContractLocationRelPk());
        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        contractListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        contractListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getContractLocationData(contractListRequestDTO);

        return response;
    }

    public ContractProgramDataResponseDTO getContractProgramData(ContractListRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();
        List<ContractProgramRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GContractProgramRel> contractProgramData = nonconformanceGeneralDAO.getContractProgramData(request.getContract(), businessUnits);

        for (int i = 0; i < contractProgramData.size(); i++) {
            ContractProgramRelDTO obj = new ContractProgramRelDTO();
            GProgramCode programCodeData = nonconformanceGeneralDAO.getProgramCodeData(contractProgramData.get(i).getProgramCode(), contractProgramData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(contractProgramData.get(i), obj);
            obj.setProgramDesc(programCodeData.getProgramDesc());
            res.add(obj);
        }
        response.setContractProgramData(res);

        return response;
    }

    public ContractProgramDataResponseDTO saveUpdateContractProgramData(ContractProgramRelSaveRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GContractProgramRel programRel : request.getgContractProgramRel()) {
                GProgramCode programCodeData = nonconformanceGeneralDAO.getActiveProgramCodeData(programRel.getProgramCode(), businessUnits);
                if (!isNull(programCodeData)) {
                    // need to check for existing relation
                    List<GContractProgramRel> duplicateCheck =  nonconformanceGeneralDAO.validateContractProgramData(session, programRel.getContract(), programRel.getProgramCode(), programRel.getGContractProgramRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, programRel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_CONTRACT_TO_PROGRAM_REL_EXIST");
                        break;
                    }
                    programRel.setOrigBusinessUnit(programCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, programRel);
                } else {
                    response.setMessage("ENTER_VALID_PROGRAM_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        contractListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        contractListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getContractProgramData(contractListRequestDTO);

        return response;
    }

    public ContractProgramDataResponseDTO deleteContractToProgramCode(ContractProgramRelDeleteRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();

        nonconformanceGeneralDAO.deleteContractToProgramCode(request.getGContractProgramRelPk());
        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        contractListRequestDTO.setQueryLbu(request.getQueryLbu());
        contractListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        response = getContractProgramData(contractListRequestDTO);

        return response;
    }

    public DefectLocationListResponseDTO getDefectLocationList(DefectLocationListRequestDTO request) {
        DefectLocationListResponseDTO response = new DefectLocationListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralDefectLocationDataDTO> defectLocationList = nonconformanceGeneralDAO.getDefectLocationList(request.getDefectLocation(),request.getDefectLocDesc(), businessUnits);
        response.setDefectLocationList(defectLocationList);

        return response;
    }

    public DefectLocationDefectDataResponseDTO getDefectLocationDefectData(DefectLocationListRequestDTO request) {
        DefectLocationDefectDataResponseDTO response = new DefectLocationDefectDataResponseDTO();
        List<DefectLocationDefectRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GDefectLocRel> defectLocationDefectData = nonconformanceGeneralDAO.getDefectLocationDefectData(request.getDefectLocation(), businessUnits);

        for (int i = 0; i < defectLocationDefectData.size(); i++) {
            DefectLocationDefectRelDTO obj = new DefectLocationDefectRelDTO();
            GDefectCodes defectCodeData = nonconformanceGeneralDAO.getDefectCodeData(defectLocationDefectData.get(i).getDefectCode(), defectLocationDefectData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(defectLocationDefectData.get(i), obj);
            obj.setDefLongDesc(defectCodeData.getDefLongDesc());
            res.add(obj);
        }
        response.setDefectLocationDefectData(res);

        return response;
    }

    public DefectLocationDefectDataResponseDTO saveUpdateDefectLocationDefectData(DefectLocationDefectRelSaveRequestDTO request) {
        DefectLocationDefectDataResponseDTO response = new DefectLocationDefectDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GDefectLocRel defectRel : request.getgDefectLocationDefectRel()) {
                GDefectCodes defectCodeData = nonconformanceGeneralDAO.getActiveDefectCodeData(defectRel.getDefectCode(), businessUnits);
                if (!isNull(defectCodeData)) {
                    // need to check for existing relation
                    List<GDefectLocRel> duplicateCheck =  nonconformanceGeneralDAO.validateDefectLocationData(session, defectRel.getDefectCode(), defectRel.getDefectLocation(), defectRel.getGDefectLocRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, defectRel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_DEFECT_LOCATION_TO_PROGRAM_REL_EXIST");
                        break;
                    }
                    defectRel.setOrigBusinessUnit(defectCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, defectRel);
                } else {
                    response.setMessage("ENTER_VALID_DEFECT_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        DefectLocationListRequestDTO defectLocationListRequestDTO = new DefectLocationListRequestDTO();
        defectLocationListRequestDTO.setDefectLocation(request.getDefectLocation());
        defectLocationListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        defectLocationListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getDefectLocationDefectData(defectLocationListRequestDTO);
        return response;
    }

    public DefectLocationDefectDataResponseDTO deleteDefectLocationToDefectCode(DefectLocationDefectRelDeleteRequestDTO request) {
        DefectLocationDefectDataResponseDTO response = new DefectLocationDefectDataResponseDTO();

        nonconformanceGeneralDAO.deleteDefectLocationDefectData(request.getGDefectLocRelPk());
        DefectLocationListRequestDTO defectLocationListRequestDTO = new DefectLocationListRequestDTO();
        defectLocationListRequestDTO.setDefectLocation(request.getDefectLocation());
        defectLocationListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        defectLocationListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getDefectLocationDefectData(defectLocationListRequestDTO);

        return response;
    }

    public TemplateNameListResponseDTO getTemplateNameList(TemplateNameListRequestDTO request) {
        TemplateNameListResponseDTO response = new TemplateNameListResponseDTO();

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<NcTaskPlanTemplateUpper> templateNameList = nonconformanceGeneralDAO.getTemplateNameList(request.getTemplateName(), request.getTemplateDesc(), businessUnits);
        response.setTemplateNameList(templateNameList);

        return response;
    }

    public NcTaskPlanTemplateNameResponseDTO getNcTaskPlanTemplateNameData(NcTaskPlanTemplateNameRequestDTO request) {
        NcTaskPlanTemplateNameResponseDTO response = new NcTaskPlanTemplateNameResponseDTO();
        List<TaskPlanTemplateLowerDTO> res = new ArrayList<>();
        String businessUnit = isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit();
        List<NcTaskPlanTemplateLower> ncTaskPlanTemplateLowerData = nonconformanceGeneralDAO.getNcTaskPlanTemplateLowerData(request.getTemplateUlsn(), List.of(businessUnit));
        for (NcTaskPlanTemplateLower ncTaskPlanTemplateLower : ncTaskPlanTemplateLowerData) {
            TaskPlanTemplateLowerDTO obj = new TaskPlanTemplateLowerDTO();
            PropertyHelper.copyProperties(ncTaskPlanTemplateLower, obj);
            if (ncTaskPlanTemplateLower.getTaskPlanMtsn() != 0) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("NC");
                memoReq.setMtsn(ncTaskPlanTemplateLower.getTaskPlanMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                MemoResponseDTO memoText = memoService.getMemoText(memoReq, ncTaskPlanTemplateLower.getBusinessUnit());
                obj.setMemoText(memoText.getText());
            }
            res.add(obj);
        }
        response.setTaskPlanTemplateNameData(res);
        return response;
    }

    public NcTaskPlanTemplateNameResponseDTO saveNcTaskPlanTaskCodeTemplate(NcTaskPlanTaskCodeTemplateSaveRequestDTO request) throws Exception {
        NcTaskPlanTemplateNameResponseDTO response = new NcTaskPlanTemplateNameResponseDTO();

        for (int i = 0; i < request.getTaskPlanTemplateLowerData().size(); i++) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getTaskPlanTemplateLowerData().get(i).getBusinessUnit());
            NcTaskCode ncTaskCodeData = nonconformanceGeneralDAO.getNcTaskCodeData(request.getTaskPlanTemplateLowerData().get(i).getTaskCode(), businessUnits);
            if (!isNull(ncTaskCodeData)) {
                if(!isNullorEmpty(request.getTaskPlanTemplateLowerData().get(i).getAssignTo())){
                    validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(request.getTaskPlanTemplateLowerData().get(i).getAssignTo());
                    if(!isNullorEmpty(validationResp.getMessage())){
                       response.setMessage(validationResp.getMessage());
                       return response;
                    }
                }
                if (request.getOldRecordKey() != 0) {
                    nonconformanceGeneralDAO.deleteTaskCodeTemplateData(request.getOldRecordKey());
                }
                request.getTaskPlanTemplateLowerData().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                request.getTaskPlanTemplateLowerData().get(i).setWhoModified(userInfo.getLoginId());
                NcTaskPlanTemplateLower ncTaskPlanTemplateLower = new NcTaskPlanTemplateLower();
                PropertyHelper.copyProperties(request.getTaskPlanTemplateLowerData().get(i), ncTaskPlanTemplateLower);
                ncTaskPlanTemplateLower.setOrigBusinessUnit(ncTaskCodeData.getBusinessUnit());
//                if(memo Text updateRelation){
                ncTaskPlanTemplateLower.setTaskPlanMtsn(memoService.saveMemo("NC", request.getTaskPlanTemplateLowerData().get(i).getBusinessUnit(), request.getTaskPlanTemplateLowerData().get(i).getMemoText(), 0L));
//                }

                nonconformanceGeneralDAO.saveUpdateDefectLocationDefectData(ncTaskPlanTemplateLower);
                NcTaskPlanTemplateNameRequestDTO ncTaskPlanTemplateNameRequestDTO = new NcTaskPlanTemplateNameRequestDTO();
                ncTaskPlanTemplateNameRequestDTO.setTemplateUlsn(request.getTemplateUlsn());
                response = getNcTaskPlanTemplateNameData(ncTaskPlanTemplateNameRequestDTO);
            } else {
                response.setMessage("ENTER_VALID_TASK_CODE");
            }
        }
        return response;
    }

    public NcTaskPlanTemplateNameResponseDTO deleteTaskCodeTemplateData(NcTaskPlanTaskCodeTemplatelDeleteRequestDTO request) {
        NcTaskPlanTemplateNameResponseDTO response = new NcTaskPlanTemplateNameResponseDTO();
        NcTaskPlanTemplateLower lowerRecord = nonconformanceGeneralDAO.getNcTaskPlanTemplateLowerByPk(request.getNcTaskPlanTemplateLowPk());
        nonconformanceGeneralDAO.deleteTaskCodeTemplateData(request.getNcTaskPlanTemplateLowPk());
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(lowerRecord.getAttachGrpTaskPlan(), "NC",
                lowerRecord.getBusinessUnit(), null, true);
        dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        NcTaskPlanTemplateNameRequestDTO ncTaskPlanTemplateNameRequestDTO = new NcTaskPlanTemplateNameRequestDTO();
        ncTaskPlanTemplateNameRequestDTO.setTemplateUlsn(request.getTemplateUlsn());
        response = getNcTaskPlanTemplateNameData(ncTaskPlanTemplateNameRequestDTO);

        return response;
    }

    public TemplateNameListResponseDTO saveTaskPlanUpperData(SaveNcTaskPlanTemplateUpperDTO request) throws SQLException {
        TemplateNameListResponseDTO response = new TemplateNameListResponseDTO();
        ZNextId ncTaskPlanTemplateUpperNext = null;
        NcTaskPlanTemplateUpper obj = new NcTaskPlanTemplateUpper();
        List<String> businessUnits = new ArrayList<>();
        businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        if(request.getTemplateUlsn() == 0) {
            //If new
            NcTaskPlanTemplateUpper entries = nonconformanceGeneralDAO.getTaskPlanTemplateRecord(request.getTemplateName(), businessUnits);
            if(entries != null) {
                response.setMessage("DUPLICATE_RECORD");
                response.setMessageType(MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        PropertyHelper.copyProperties(request, obj);
        if (obj.getTemplateUlsn() == 0) {
            ncTaskPlanTemplateUpperNext = getNext("NC_TASK_PLAN_TEMPLATE_UPPER", obj.getBusinessUnit(), "TEMPLATE_ULSN");
            obj.setTemplateUlsn(ncTaskPlanTemplateUpperNext.getNextId());
        }
        obj.setDateModified(dateUtils.getCurrentUTCDate());
        obj.setWhoModified(userInfo.getLoginId());
        nonconformanceGeneralDAO.saveTaskPlanUpperData(obj);
        TemplateNameListRequestDTO res = new TemplateNameListRequestDTO();
        res.setTemplateName(request.getLastQueriedTemplateName());
        res.setTemplateDesc(request.getLastQueriedTemplateDesc());
        res.setBusinessUnit(request.getBusinessUnit());
        response = getTemplateNameList(res);
        return response;
    }

    public void deleteTaskPlanUpperData(NcTaskPlanTemplateNameDeleteRequestDTO request) {
        NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper = utilDAO.getRecordByPk(request.getNcTaskPlanTemplateUppPk(),
                "ncTaskPlanTemplateUppPk", NcTaskPlanTemplateUpper.class);
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncTaskPlanTemplateUpper.getBusinessUnit());
        List<NcTaskPlanTemplateLower> lowerRecordList = nonconformanceGeneralDAO.getNcTaskPlanTemplateLowerData(
                request.getTemplateUlsn(), businessUnitList);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncTaskPlanTemplateUpper.getTemplateName(), "templateName", NcTypeTaskPlanTemplate.class);
        nonconformanceGeneralDAO.deleteNcTaskPlanUpperData(request.getNcTaskPlanTemplateUppPk());
        nonconformanceGeneralDAO.deleteAllNcTaskUpperDataFromLower(request.getTemplateUlsn(), ncTaskPlanTemplateUpper.getBusinessUnit());
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        for (NcTaskPlanTemplateLower lowerRecord : lowerRecordList) {
            dmWhereUsedDTOList.add(new DmWhereUsedDTO(lowerRecord.getAttachGrpTaskPlan(), "NC",
                    lowerRecord.getBusinessUnit(), null, true));
        }
        dmDocumentService.deleteOrReactivateDmWhereUsedList(dmWhereUsedDTOList);
    }

    public DefectListResponseDTO getDefectList(DefectListRequestDTO request) {
        DefectListResponseDTO response = new DefectListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralDefectDataDTO> defectList = nonconformanceGeneralDAO.getDefectList(request.getDefectCode(), request.getDefLongDesc(), businessUnits);
        response.setDefectList(defectList);

        return response;
    }

    public DefectFactoryDataResponseDTO getDefectFactoryData(DefectListRequestDTO request) {
        DefectFactoryDataResponseDTO response = new DefectFactoryDataResponseDTO();
        List<DefectFactoryRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GFctryDfctRel> defectFactoryData = nonconformanceGeneralDAO.getDefectFactoryData(request.getDefectCode(), businessUnits);

        for (int i = 0; i < defectFactoryData.size(); i++) {
            DefectFactoryRelDTO obj = new DefectFactoryRelDTO();
            GFactoryCode factoryCodeData = nonconformanceGeneralDAO.getFactoryCodeData(defectFactoryData.get(i).getFactoryCode(), defectFactoryData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(defectFactoryData.get(i), obj);
            obj.setFactoryDesc((factoryCodeData != null) ? factoryCodeData.getFactoryDesc() : "");
            res.add(obj);
        }
        response.setDefectFactoryData(res);

        return response;
    }

    public DefectFactoryDataResponseDTO saveUpdateDefectToFactoryData(DefectFactoryRelSaveRequestDTO request) {
        DefectFactoryDataResponseDTO response = new DefectFactoryDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GFctryDfctRel rel : request.getgFctryDfctRel()) {
                GFactoryCode factoryCodeData = nonconformanceGeneralDAO.getActiveFactoryCodeData(rel.getFactoryCode(), businessUnits);
                if (!isNull(factoryCodeData)) {
                    // need to check for existing relation
                    List<GFctryDfctRel> duplicateCheck =  nonconformanceGeneralDAO.validateDefectFactoryData(session, rel.getDefectCode(), rel.getFactoryCode(), rel.getGFctryDfctRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_DEFECT_TO_FACTORY_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(factoryCodeData.getBusinessUnit());
                    rel.setDateModified(dateUtils.getCurrentUTCDate());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_FACTORY_CODE");
                    return response;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        DefectListRequestDTO defectListRequestDTO = new DefectListRequestDTO();
        defectListRequestDTO.setDefectCode(request.getDefectCode());
        defectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        defectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getDefectFactoryData(defectListRequestDTO);
        return response;
    }

    public DefectFactoryDataResponseDTO deleteDefectToFactoryCode(DefectFactoryRelDeleteRequestDTO request) {
        DefectFactoryDataResponseDTO response = new DefectFactoryDataResponseDTO();

        nonconformanceGeneralDAO.deleteDefectToFactoryCode(request.getGFctryDfctRelPk());
        DefectListRequestDTO defectListRequestDTO = new DefectListRequestDTO();
        defectListRequestDTO.setDefectCode(request.getDefectCode());
        defectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        defectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getDefectFactoryData(defectListRequestDTO);

        return response;
    }

    public FactoryListResponseDTO getFactoryList(FactoryListRequestDTO request) {
        FactoryListResponseDTO response = new FactoryListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralFactoryDataDTO> factoryList = nonconformanceGeneralDAO.getFactoryList(request.getFactoryCode(), request.getFactoryDesc(), businessUnits);
        response.setFactoryList(factoryList);

        return response;
    }

    public FactoryDefectDataResponseDTO getFactoryDefectData(FactoryListRequestDTO request) {
        FactoryDefectDataResponseDTO response = new FactoryDefectDataResponseDTO();
        List<DefectFactoryRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GFctryDfctRel> factoryDefectData = nonconformanceGeneralDAO.getFactoryDefectData(request.getFactoryCode(), businessUnits);

        for (int i = 0; i < factoryDefectData.size(); i++) {
            DefectFactoryRelDTO obj = new DefectFactoryRelDTO();
            GDefectCodes defectCodeData = nonconformanceGeneralDAO.getDefectData(factoryDefectData.get(i).getDefectCode(), factoryDefectData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(factoryDefectData.get(i), obj);
            obj.setDefLongDesc((defectCodeData != null) ? defectCodeData.getDefLongDesc() : "");
            res.add(obj);
        }
        response.setFactoryDefectData(res);

        return response;
    }

    public FactoryDefectDataResponseDTO saveUpdateFactoryToDefect(DefectFactoryRelSaveRequestDTO request) {
        FactoryDefectDataResponseDTO response = new FactoryDefectDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GFctryDfctRel rel : request.getgFctryDfctRel()) {
                GDefectCodes defectCodeData = nonconformanceGeneralDAO.getActiveDefectData(rel.getDefectCode(), businessUnits);
                if (!isNull(defectCodeData)) {
                    // need to check for existing relation
                    List<GFctryDfctRel> duplicateCheck =  nonconformanceGeneralDAO.validateDefectFactoryData(session, rel.getDefectCode(), rel.getFactoryCode(), rel.getGFctryDfctRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_FACTORY_TO_DEFECT_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(defectCodeData.getBusinessUnit());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setDateModified(dateUtils.getCurrentUTCDate());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_DEFECT_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getFactoryDefectData(factoryListRequestDTO);
        return response;
    }

    public FactoryDefectDataResponseDTO deleteFactoryToDefectCode(DefectFactoryRelDeleteRequestDTO request) {
        FactoryDefectDataResponseDTO response = new FactoryDefectDataResponseDTO();

        nonconformanceGeneralDAO.deleteDefectToFactoryCode(request.getGFctryDfctRelPk());
        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getFactoryDefectData(factoryListRequestDTO);

        return response;
    }

    public FactoryOperationDataResponseDTO getFactoryOperationData(FactoryListRequestDTO request) {
        FactoryOperationDataResponseDTO response = new FactoryOperationDataResponseDTO();
        List<FactoryOperationRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GFactoryOperationRel> factoryOperationData = nonconformanceGeneralDAO.getFactoryOperationData(request.getFactoryCode(), businessUnits);

        for (int i = 0; i < factoryOperationData.size(); i++) {
            FactoryOperationRelDTO obj = new FactoryOperationRelDTO();
            GOperation operationCodeData = nonconformanceGeneralDAO.getOperationCodeData(factoryOperationData.get(i).getOperationCode(), factoryOperationData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(factoryOperationData.get(i), obj);
            obj.setOperationDesc(operationCodeData.getOperationDesc());
            res.add(obj);
        }
        response.setFactoryOperationData(res);

        return response;
    }

    public FactoryOperationDataResponseDTO saveUpdateFactoryToOperation(FactoryOperationRelSaveRequestDTO request) {
        FactoryOperationDataResponseDTO response = new FactoryOperationDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GFactoryOperationRel rel : request.getgFactoryOperationRel()) {
                GOperation operationCodeData = nonconformanceGeneralDAO.getActiveOperationCodeData(rel.getOperationCode(), businessUnits);
                if (!isNull(operationCodeData)) {
                    // need to check for existing relation
                    List<GFactoryOperationRel> duplicateCheck =  nonconformanceGeneralDAO.validateFactoryOperationData(session, rel.getFactoryCode(), rel.getOperationCode(), rel.getGFactoryOperationRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_FACTORY_TO_OPERATION_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(operationCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_OPERATION_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getFactoryOperationData(factoryListRequestDTO);

        return response;
    }

    public FactoryOperationDataResponseDTO deleteFactoryToOperationCode(FactoryOperationRelDeleteRequestDTO request) {
        FactoryOperationDataResponseDTO response = new FactoryOperationDataResponseDTO();

        nonconformanceGeneralDAO.deleteFactoryToOperationCode(request.getGFactoryOperationRelPk());
        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getFactoryOperationData(factoryListRequestDTO);

        return response;
    }

    public ProcessListResponseDTO getProcessList(ProcessListRequestDTO request) {
        ProcessListResponseDTO response = new ProcessListResponseDTO();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralProcessDataDTO> processList = nonconformanceGeneralDAO.getProcessList(request.getProcessCode(),request.getProcessDesc(), businessUnits);
        response.setProcessList(processList);

        return response;
    }

    public ProcessDefectDataResponseDTO getProcessDefectData(ProcessListRequestDTO request) {
        ProcessDefectDataResponseDTO response = new ProcessDefectDataResponseDTO();
        List<ProcessToDefectRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GProcessToDefectRel> processDefectData = nonconformanceGeneralDAO.getProcessDefectData(request.getProcessCode(), businessUnits);

        for (int i = 0; i < processDefectData.size(); i++) {
            ProcessToDefectRelDTO obj = new ProcessToDefectRelDTO();
            GDefectCodes defectCodeData = nonconformanceGeneralDAO.getDefectCodeData(processDefectData.get(i).getDefectCode(), processDefectData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(processDefectData.get(i), obj);
            obj.setDefLongDesc(defectCodeData.getDefLongDesc());
            res.add(obj);
        }
        response.setProcessDefectData(res);

        return response;
    }

    public ProcessDefectDataResponseDTO saveUpdateProcessToDefectData(ProcessDefectRelSaveRequestDTO request) {
        ProcessDefectDataResponseDTO response = new ProcessDefectDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GProcessToDefectRel rel : request.getgProcessToDefectRel()) {
                GDefectCodes defectCodeData = nonconformanceGeneralDAO.getActiveDefectCodeData(rel.getDefectCode(), businessUnits);
                if (!isNull(defectCodeData)) {
                    // need to check for existing relation
                    List<GProcessToDefectRel> duplicateCheck =  nonconformanceGeneralDAO.validateProcessDefectData(session, rel.getProcessCode(), rel.getDefectCode(), rel.getGProcessToDefectRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_PROCESS_TO_DEFECT_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(defectCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_DEFECT_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ProcessListRequestDTO processListRequestDTO = new ProcessListRequestDTO();
        processListRequestDTO.setProcessCode(request.getProcessCode());
        processListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        processListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProcessDefectData(processListRequestDTO);
        return response;
    }

    public ProcessDefectDataResponseDTO deleteProcessToDefectCode(ProcessDefectRelDeleteRequestDTO request) {
        ProcessDefectDataResponseDTO response = new ProcessDefectDataResponseDTO();

        nonconformanceGeneralDAO.deleteProcessDefectData(request.getGProcessToDefectRelPk());
        ProcessListRequestDTO processListRequestDTO = new ProcessListRequestDTO();
        processListRequestDTO.setProcessCode(request.getProcessCode());
        processListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        processListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProcessDefectData(processListRequestDTO);

        return response;
    }

    public ProgramListResponseDTO getProgramList(ProgramListRequestDTO request) {
        ProgramListResponseDTO response = new ProgramListResponseDTO();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralProgramDataDTO> programList = nonconformanceGeneralDAO.getProgramList(request.getProgramCode(), request.getProgramDesc(), request.getUseProgramMrbAppr(), businessUnits);
        response.setProgramList(programList);

        return response;
    }

    public ProgramProjectDataResponseDTO getProgramProjectData(ProgramListRequestDTO request) {
        ProgramProjectDataResponseDTO response = new ProgramProjectDataResponseDTO();
        List<ProgramProjectRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GProgramProjectRel> programProjectData = nonconformanceGeneralDAO.getProgramProjectData(request.getProgramCode(), businessUnits);

        for (int i = 0; i < programProjectData.size(); i++) {
            ProgramProjectRelDTO obj = new ProgramProjectRelDTO();
            GProject projectCodeData = nonconformanceGeneralDAO.getProjectCodeData(programProjectData.get(i).getProject(), programProjectData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(programProjectData.get(i), obj);
            obj.setProjectDesc(projectCodeData.getProjectDesc());
            res.add(obj);
        }
        response.setProgramProjectData(res);

        return response;
    }

    public ProgramProjectDataResponseDTO saveUpdateProgramToProjectData(ProgramProjectRelSaveRequestDTO request) {
        ProgramProjectDataResponseDTO response = new ProgramProjectDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GProgramProjectRel rel : request.getgProgramProjectRel()) {
                GProject projectCodeData = nonconformanceGeneralDAO.getActiveProjectCodeData(rel.getProject(), businessUnits);
                if (!isNull(projectCodeData)) {
                    // need to check for existing relation
                    List<GProgramProjectRel> duplicateCheck =  nonconformanceGeneralDAO.validateProgramProjData(session, rel.getProgramCode(), rel.getProject(), rel.getGProgramProjectRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_PROGRAM_TO_PROJECT_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(projectCodeData.getBusinessUnit());
                    rel.setDateModified(dateUtils.getCurrentUTCDate());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_PROJECT_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ProgramListRequestDTO programListRequestDTO = new ProgramListRequestDTO();
        programListRequestDTO.setProgramCode(request.getProgramCode());
        programListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        programListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProgramProjectData(programListRequestDTO);
        return response;
    }

    public ProgramProjectDataResponseDTO deleteProgramToProjectCode(ProgramProjectRelDeleteRequestDTO request) {
        ProgramProjectDataResponseDTO response = new ProgramProjectDataResponseDTO();

        nonconformanceGeneralDAO.deleteProgramToProjectCode(request.getGProgramProjectRelPk());
        ProgramListRequestDTO programListRequestDTO = new ProgramListRequestDTO();
        programListRequestDTO.setProgramCode(request.getProgramCode());
        programListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        programListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProgramProjectData(programListRequestDTO);

        return response;
    }

    public ProjectListResponseDTO getProjectList(ProjectListRequestDTO request) {
        ProjectListResponseDTO response = new ProjectListResponseDTO();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<NcGeneralProjectDataDTO> projectList = nonconformanceGeneralDAO.getProjectList(request.getProject(), request.getContract(), request.getPriorityRating(), request.getProjectDesc(), businessUnits);
        response.setProjectList(projectList);

        return response;
    }

    public ProjectProgramDataResponseDTO getProjectProgramData(ProjectListRequestDTO request) {
        ProjectProgramDataResponseDTO response = new ProjectProgramDataResponseDTO();
        List<ProjectProgramRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GProjectProgramRel> projectProgramData = nonconformanceGeneralDAO.getProjectProgramData(request.getProject(), businessUnits);

        for (int i = 0; i < projectProgramData.size(); i++) {
            ProjectProgramRelDTO obj = new ProjectProgramRelDTO();
            GProgramCode programCodeData = nonconformanceGeneralDAO.getProgramCodeData(projectProgramData.get(i).getProgramCode(), projectProgramData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(projectProgramData.get(i), obj);
            obj.setProgramDesc(programCodeData.getProgramDesc());
            res.add(obj);
        }
        response.setProjectProgramData(res);
        return response;
    }

    public ProjectProgramDataResponseDTO saveUpdateProjectToProgramData(ProjectProgramRelSaveRequestDTO request) {
        ProjectProgramDataResponseDTO response = new ProjectProgramDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(GProjectProgramRel rel : request.getgProjectProgramRel()) {
                GProgramCode programCodeData = nonconformanceGeneralDAO.getActiveProgramCodeData(rel.getProgramCode(), businessUnits);
                if (!isNull(programCodeData)) {
                    // need to check for existing relation
                    List<GProjectProgramRel> duplicateCheck =  nonconformanceGeneralDAO.validateProjectProgramData(session, rel.getProgramCode(), rel.getProject(), rel.getGProjectProgramRelPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_PROJECT_TO_PROGRAM_REL_EXIST");
                        break;
                    }
                    rel.setOrigBusinessUnit(programCodeData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_PROGRAM_CODE");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ProjectListRequestDTO projectListRequestDTO = new ProjectListRequestDTO();
        projectListRequestDTO.setProject(request.getProject());
        projectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        projectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProjectProgramData(projectListRequestDTO);
        return response;
    }

    public ProjectProgramDataResponseDTO deleteProjectToProgramCode(ProjectProgramRelDeleteRequestDTO request) {
        ProjectProgramDataResponseDTO response = new ProjectProgramDataResponseDTO();

        nonconformanceGeneralDAO.deleteProjectToProgramCode(request.getGProjectProgramRelPk());
        ProjectListRequestDTO projectListRequestDTO = new ProjectListRequestDTO();
        projectListRequestDTO.setProject(request.getProject());
        projectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        projectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProjectProgramData(projectListRequestDTO);

        return response;
    }

    public ProgramNcrApprovalDataResponseDTO getProgramNcrApprovalData(ProgramListRequestDTO request) {
        ProgramNcrApprovalDataResponseDTO response = new ProgramNcrApprovalDataResponseDTO();
        List<ProgramLoginRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<NcProgramToLogin> programLoginData = nonconformanceGeneralDAO.getProgramLoginIdData(request.getProgramCode(), businessUnits);

        for (int i = 0; i < programLoginData.size(); i++) {
            ProgramLoginRelDTO obj = new ProgramLoginRelDTO();
            AcIds loginIdData = userDAO.getAcIds(programLoginData.get(i).getLoginid());
            PropertyHelper.copyProperties(programLoginData.get(i), obj);
            obj.setFirstname(loginIdData.getFirstname());
            obj.setLastname(loginIdData.getLastname());
            res.add(obj);
        }
        response.setProgramNcrApprovalData(res);

        return response;
    }

    public ProgramNcrApprovalDataResponseDTO saveUpdateProgramNcrApprovalCodeData(ProgramNcrApprovalRelSaveRequestDTO request) {
        ProgramNcrApprovalDataResponseDTO response = new ProgramNcrApprovalDataResponseDTO();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(NcProgramToLogin rel : request.getNcProgramToLoginRel()) {
                List<String> loginIdList = userDAO.getLoginIdList(session, Collections.singletonList(rel.getLoginid()), rel.getBusinessUnit());
                if (!loginIdList.isEmpty()) {
                    // need to check for existing relation
                    List<NcProgramToLogin> duplicateCheck =  nonconformanceGeneralDAO.validateProgramNcrData(session, rel.getProgramCode(), rel.getLoginid(), rel.getNcProgramToLoginPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
                        break;
                    }
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        
        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ProgramListRequestDTO programListRequestDTO = new ProgramListRequestDTO();
        programListRequestDTO.setProgramCode(request.getProgramCode());
        programListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        programListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProgramNcrApprovalData(programListRequestDTO);
        return response;
    }

    public ProgramNcrApprovalDataResponseDTO deleteProgramToNcrApprovalCode(ProgramNcrApprovalRelDeleteRequestDTO request) {
        ProgramNcrApprovalDataResponseDTO response = new ProgramNcrApprovalDataResponseDTO();

        nonconformanceGeneralDAO.deleteProgramToNcrApprovalCode(request.getNcProgramToLoginPk());
        ProgramListRequestDTO programListRequestDTO = new ProgramListRequestDTO();
        programListRequestDTO.setProgramCode(request.getProgramCode());
        programListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        programListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProgramNcrApprovalData(programListRequestDTO);

        return response;
    }

    public ProjectNcrApprovalDataResponseDTO getProjectNcrApprovalData(ProjectListRequestDTO request) {
        ProjectNcrApprovalDataResponseDTO response = new ProjectNcrApprovalDataResponseDTO();
        List<ProjectLoginRelDTO> res = new ArrayList();

        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<NcProLog> projectLoginData = nonconformanceGeneralDAO.getProjectLoginIdData(request.getProject(), businessUnits);

        for (int i = 0; i < projectLoginData.size(); i++) {
            ProjectLoginRelDTO obj = new ProjectLoginRelDTO();
            AcIds loginIdData = userDAO.getAcIds(projectLoginData.get(i).getLoginid());
            PropertyHelper.copyProperties(projectLoginData.get(i), obj);
            obj.setFirstname(loginIdData.getFirstname());
            obj.setLastname(loginIdData.getLastname());
            res.add(obj);
        }
        response.setProjectNcrApprovalData(res);

        return response;
    }

    public ProjectNcrApprovalDataResponseDTO saveUpdateProjectToNcrApprovalCode(ProjectNcrApprovalRelSaveRequestDTO request) {
        ProjectNcrApprovalDataResponseDTO response = new ProjectNcrApprovalDataResponseDTO();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(NcProLog rel : request.getNcProjectToLoginRel()) {
                List<String> loginIdList = userDAO.getLoginIdList(session, Collections.singletonList(rel.getLoginid()), rel.getBusinessUnit());
                if (!loginIdList.isEmpty()) {
                    // need to check for existing relation
                    List<NcProLog> duplicateCheck =  nonconformanceGeneralDAO.validateProjectNcrData(session, rel.getNcProject(), rel.getLoginid(), rel.getNcProLogPk(), businessUnitService.getAllChildrenOrParentBusinessUnits(session, rel.getBusinessUnit()));
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_PROJECT_TO_LOGIN_ID_REL_EXIST");
                        break;
                    }
                    nonconformanceGeneralDAO.saveOrUpdate(session, rel);
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        ProjectListRequestDTO projectListRequestDTO = new ProjectListRequestDTO();
        projectListRequestDTO.setProject(request.getNcProject());
        projectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        projectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProjectNcrApprovalData(projectListRequestDTO);

        return response;
    }

    public ProjectNcrApprovalDataResponseDTO deleteProjectToNcrApprovalCode(ProjectNcrApprovalRelDeleteRequestDTO request) {
        ProjectNcrApprovalDataResponseDTO response = new ProjectNcrApprovalDataResponseDTO();

        nonconformanceGeneralDAO.deleteProjectToNcrApprovalCode(request.getNcProLogPk());
        ProjectListRequestDTO projectListRequestDTO = new ProjectListRequestDTO();
        projectListRequestDTO.setProject(request.getNcProject());
        projectListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        projectListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getProjectNcrApprovalData(projectListRequestDTO);

        return response;
    }

    public FactoryDispositionCommentDataResponseDTO getFactoryDispCommentsData(FactoryListRequestDTO request) {
        FactoryDispositionCommentDataResponseDTO response = new FactoryDispositionCommentDataResponseDTO();
        List<FactoryDisposionCommentRelDTO> res = new ArrayList();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<NcStdDspToFct> factoryDispData = nonconformanceGeneralDAO.getFactoryDispCommentsData(request.getFactoryCode(), businessUnits);

        for (int i = 0; i < factoryDispData.size(); i++) {
            FactoryDisposionCommentRelDTO obj = new FactoryDisposionCommentRelDTO();
            GStandardDisp dispCommentData = nonconformanceGeneralDAO.getDispCommentData(factoryDispData.get(i).getUniquesn(), factoryDispData.get(i).getOrigBusinessUnit());
            PropertyHelper.copyProperties(factoryDispData.get(i), obj);
            obj.setShortDesc(dispCommentData.getShortDesc());
            obj.setStandDispMtsn(dispCommentData.getStandDispMtsn());

            if ((dispCommentData.getStandDispMtsn()) != 0) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("NC");
                memoReq.setMtsn(dispCommentData.getStandDispMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                MemoResponseDTO memoText = memoService.getMemoText(memoReq, dispCommentData.getBusinessUnit());
                obj.setMemoText(memoText.getText());
            }
            obj.setAttachmentGrp(dispCommentData.getAttachmentGrp());
            res.add(obj);
        }
        response.setFactoryDispositionData(res);

        return response;
    }

    public FactoryDispositionCommentDataResponseDTO saveUpdateFactoryToDispComment(FactoryDispositionCommentRelSaveRequestDTO request) {
        FactoryDispositionCommentDataResponseDTO response = new FactoryDispositionCommentDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(FactoryDisposionCommentRelDTO rel : request.getgFactoryDispositionRel()) {
                GStandardDisp dispCommentData = nonconformanceGeneralDAO.getActiveDispCommentDataByShortDesc(rel.getShortDesc(), businessUnits);
                if (!isNull(dispCommentData)) {
                    // need to check for existing relation
                    List<NcStdDspToFct> duplicateCheck =  nonconformanceGeneralDAO.validateFactoryDspData(session, rel.getFactoryCode(), rel.getUniquesn(), rel.getNcStdDspToFctPk(), rel.getBusinessUnit(), dispCommentData.getBusinessUnit());
                    if(duplicateCheck != null && duplicateCheck.size() > 0){
                        response.setMessage("DUPLICATE_FACTORY_TO_DISP_COMMENT_REL_EXIST");
                        break;
                    }
                    NcStdDspToFct ncStdDspToFct = new NcStdDspToFct();
                    PropertyHelper.copyProperties(rel, ncStdDspToFct);
                    ncStdDspToFct.setUniquesn(dispCommentData.getUniquesn());
                    ncStdDspToFct.setOrigBusinessUnit(dispCommentData.getBusinessUnit());
                    nonconformanceGeneralDAO.saveOrUpdate(session, ncStdDspToFct);
                } else {
                    response.setMessage("ENTER_VALID_DISP_COMMENT");
                    break;
                }
            }
            if(isNullorEmpty(response.getMessage())) {
                tx.commit();
            } else {
                tx.rollback();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        response = getFactoryDispCommentsData(factoryListRequestDTO);

        return response;
    }

    public FactoryDispositionCommentDataResponseDTO deleteFactoryToDispositionComment(FactoryDispCommentlRelDeleteRequestDTO request) {
        FactoryDispositionCommentDataResponseDTO response = new FactoryDispositionCommentDataResponseDTO();

        nonconformanceGeneralDAO.deleteFactoryToDispositionComment(request.getNcStdDspToFctPk());
        FactoryListRequestDTO factoryListRequestDTO = new FactoryListRequestDTO();
        factoryListRequestDTO.setFactoryCode(request.getFactoryCode());
        factoryListRequestDTO.setQueryLbu(request.getQueryLbu());
        factoryListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        response = getFactoryDispCommentsData(factoryListRequestDTO);

        return response;
    }

    public DayOfWeekDataResponseDTO getDayOfWeekData(DayOfWeekRequestDTO request) {
        DayOfWeekDataResponseDTO response = new DayOfWeekDataResponseDTO();

        List<GAgeHours> gAgeHours = nonconformanceGeneralDAO.getDayOfWeekData(request.getBusinessUnit());
        response.setDayOfWeekList(gAgeHours);

        return response;
    }

    public DayOfWeekDataResponseDTO deleteDayData(DeleteDayOfWeekRequestDTO request) {
        DayOfWeekDataResponseDTO response = new DayOfWeekDataResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        nonconformanceGeneralDAO.deleteDayData(request.getDow(), businessUnitList);
        DayOfWeekRequestDTO dayOfWeekRequestDTO = new DayOfWeekRequestDTO();
        dayOfWeekRequestDTO.setBusinessUnit(request.getBusinessUnit());
        response = getDayOfWeekData(dayOfWeekRequestDTO);

        return response;
    }

    public DayOfWeekDataResponseDTO saveGAgeHoursData(SaveDayOfWeekRequestDTO request) {
        DayOfWeekDataResponseDTO response = new DayOfWeekDataResponseDTO();
        GAgeHours obj = new GAgeHours();
        int x = 0;
        if ("T".equals(request.getgAgeHours().getH1())) {
            x++;
        }else{
            request.getgAgeHours().setH1("F");
        }
        if ("T".equals(request.getgAgeHours().getH2())) {
            x++;
        }else{
            request.getgAgeHours().setH2("F");
        }
        if ("T".equals(request.getgAgeHours().getH3())) {
            x++;
        }else{
            request.getgAgeHours().setH3("F");
        }
        if ("T".equals(request.getgAgeHours().getH4())) {
            x++;
        }else{
            request.getgAgeHours().setH4("F");
        }
        if ("T".equals(request.getgAgeHours().getH5())) {
            x++;
        }else{
            request.getgAgeHours().setH5("F");
        }
        if ("T".equals(request.getgAgeHours().getH6())) {
            x++;
        }else{
            request.getgAgeHours().setH6("F");
        }
        if ("T".equals(request.getgAgeHours().getH7())) {
            x++;
        }else{
            request.getgAgeHours().setH7("F");
        }
        if ("T".equals(request.getgAgeHours().getH8())) {
            x++;
        }else{
            request.getgAgeHours().setH8("F");
        }
        if ("T".equals(request.getgAgeHours().getH9())) {
            x++;
        }else{
            request.getgAgeHours().setH9("F");
        }
        if ("T".equals(request.getgAgeHours().getH10())) {
            x++;
        }else{
            request.getgAgeHours().setH10("F");
        }
        if ("T".equals(request.getgAgeHours().getH11())) {
            x++;
        }else{
            request.getgAgeHours().setH11("F");
        }
        if ("T".equals(request.getgAgeHours().getH12())) {
            x++;
        }else{
            request.getgAgeHours().setH12("F");
        }
        if ("T".equals(request.getgAgeHours().getH13())) {
            x++;
        }else{
            request.getgAgeHours().setH13("F");
        }
        if ("T".equals(request.getgAgeHours().getH14())) {
            x++;
        }else{
            request.getgAgeHours().setH14("F");
        }
        if ("T".equals(request.getgAgeHours().getH15())) {
            x++;
        }else{
            request.getgAgeHours().setH15("F");
        }
        if ("T".equals(request.getgAgeHours().getH16())) {
            x++;
        }else{
            request.getgAgeHours().setH16("F");
        }
        if ("T".equals(request.getgAgeHours().getH17())) {
            x++;
        }else{
            request.getgAgeHours().setH17("F");
        }
        if ("T".equals(request.getgAgeHours().getH18())) {
            x++;
        }else{
            request.getgAgeHours().setH18("F");
        }
        if ("T".equals(request.getgAgeHours().getH19())) {
            x++;
        }else{
            request.getgAgeHours().setH19("F");
        }
        if ("T".equals(request.getgAgeHours().getH20())) {
            x++;
        }else{
            request.getgAgeHours().setH20("F");
        }
        if ("T".equals(request.getgAgeHours().getH21())) {
            x++;
        }else{
            request.getgAgeHours().setH21("F");
        }
        if ("T".equals(request.getgAgeHours().getH22())) {
            x++;
        }else{
            request.getgAgeHours().setH22("F");
        }
        if ("T".equals(request.getgAgeHours().getH23())) {
            x++;
        }else{
            request.getgAgeHours().setH23("F");
        }
        if ("T".equals(request.getgAgeHours().getH24())) {
            x++;
        }else{
            request.getgAgeHours().setH24("F");
        }
        PropertyHelper.copyProperties(request.getgAgeHours(), obj);
        obj.setHrs(new Long(x));
        nonconformanceGeneralDAO.saveGAgeHoursData(obj);
        List<GAgeHours> gAgeHours = nonconformanceGeneralDAO.getDayOfWeekData(request.getBusinessUnit());
        response.setDayOfWeekList(gAgeHours);

        return response;
    }

    public NonconformListResponseDTO getNcListForEsca(NcListEscalationRequestDTO request) {
        NonconformListResponseDTO response = new NonconformListResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        List<String> ncTypeList = new ArrayList<>();
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("NCTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setNcList(new ArrayList<>());
                return response;
            }
        }
        if (isNull(request.getNcType())) {
            NcTypeListResponseDTO ncType = new NcTypeListResponseDTO();
            ncType.setNcTypeList(ncTypeDAO.getNcTypeList(buList, editAllowedTypeList));
            for (int i = 0; i < ncType.getNcTypeList().size(); i++) {
                ncTypeList.add(ncType.getNcTypeList().get(i).getTypeCode());
            }
        }

        List<Nonconform> getNcListForEsca = nonconformanceGeneralDAO.getNonconformanceList(request, ncTypeList);
        response.setNcList(getNcListForEsca);

        return response;
    }

    public NonconformListResponseDTO saveEscalationData(SaveEscalationDataRequestDTO request) {
        NonconformListResponseDTO response = new NonconformListResponseDTO();
        NcListEscalationRequestDTO req = new NcListEscalationRequestDTO();
//        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
//        boolean isValidLogin = !isNull(businessUnitDAO.getAcIdsBum(request.getNonconform().getLastEscLoginid(), businessUnitList));
//        if (!isValidLogin) {
//            response.setMessage("INVALID_LOGINID");
//            return response;
//        } else {
            nonconformanceGeneralDAO.saveEscalationData(request.getNonconform());
            PropertyHelper.copyProperties(request, req);
            response = getNcListForEsca(req);
//        }
        return response;
    }

    public LocationFactoryRelListResponseDTO getLocationFactoryRelList(LocationCodeListRequestDTO request) {
        LocationFactoryRelListResponseDTO response = new LocationFactoryRelListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<LocationFactoryRelDTO> locationToFactoryList = nonconformanceGeneralDAO.getLocationFactoryRelList(
                request.getLocateCode(), businessUnitList);
        response.setLocationFactoryRelList(locationToFactoryList);
        return response;
    }

    public LocationFactoryRelListResponseDTO saveUpdateLocationFactoryRel(LocationFactoryRelSaveUpdateRequestDTO request) {
        LocationFactoryRelListResponseDTO response = new LocationFactoryRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GLocationFactoryRel> relListToSave = new ArrayList<>();
        List<String> duplicateFactoryList = new ArrayList<>();
        List<String> factoryListNotSharingModule = new ArrayList<>();
        for (GLocationFactoryRel rel: request.getLocationFactoryRelList()) {
            GFactoryCode gFactoryCode = factoryDAO.getFactory(rel.getFactoryCode(), businessUnitList);
            if (isNull(gFactoryCode)) {
                response.setMessage("ENTER_VALID_FACTORY_CODE");
                return response;
            }
            List<GLocationFactoryRel> duplicateCheck =  nonconformanceGeneralDAO.validateLocationFactoryRel(
                    rel.getLocateCode(), rel.getFactoryCode(), rel.getGLocationFactoryRelPk(),
                    businessUnitService.getAllChildrenOrParentBusinessUnits(rel.getBusinessUnit()));
            if (!isNull(duplicateCheck) && !duplicateCheck.isEmpty()) {
                duplicateFactoryList.add(rel.getFactoryCode());
                continue;
            }
            GLocationCodes gLocationCodes = nonconformanceGeneralDAO.getActiveLocationCodeData(rel.getLocateCode(), businessUnitList);
            if (!isNull(gLocationCodes) &&
                    !((gFactoryCode.getAppliesToAm().equals("T") && gLocationCodes.getAppliesToAm().equals("T")) ||
                    (gFactoryCode.getAppliesToCa().equals("T") && gLocationCodes.getAppliesToCa().equals("T")) ||
                    (gFactoryCode.getAppliesToDm().equals("T") && gLocationCodes.getAppliesToDm().equals("T")) ||
                    (gFactoryCode.getAppliesToIp().equals("T") && gLocationCodes.getAppliesToIp().equals("T")) ||
                    (gFactoryCode.getAppliesToNc().equals("T") && gLocationCodes.getAppliesToNc().equals("T")) ||
                    (gFactoryCode.getAppliesToRi().equals("T") && gLocationCodes.getAppliesToRi().equals("T")))) {
                factoryListNotSharingModule.add(rel.getFactoryCode());
            }
            rel.setOrigBusinessUnit(gFactoryCode.getBusinessUnit());
            rel.setWhoModified(userInfo.getLoginId());
            rel.setDateModified(dateUtils.getCurrentUTCDate());
            relListToSave.add(rel);
        }
        nonconformanceGeneralDAO.saveOrUpdateObjects(relListToSave);
        LocationCodeListRequestDTO locationCodeListRequestDTO = new LocationCodeListRequestDTO();
        locationCodeListRequestDTO.setLocateCode(request.getLocateCode());
        locationCodeListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        locationCodeListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getLocationFactoryRelList(locationCodeListRequestDTO);
        response.setDuplicateFactoryList(duplicateFactoryList);
        response.setFactoryListNotSharingModule(factoryListNotSharingModule);
        return response;
    }

    public BaseDTO deleteLocationFactoryRel(LocationFactoryRelDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        nonconformanceGeneralDAO.deleteObject(request.getLocationFactoryRel());
        return response;
    }

    public LocationWorkCenterRelListResponseDTO getLocationWorkCenterRelList(LocationCodeListRequestDTO request) {
        LocationWorkCenterRelListResponseDTO response = new LocationWorkCenterRelListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<LocationWorkCenterRelDTO> locationToWorkCenterList = nonconformanceGeneralDAO.getLocationWorkCenterRelList(
                request.getLocateCode(), businessUnitList);
        response.setLocationWorkCenterRelList(locationToWorkCenterList);
        return response;
    }

    public LocationWorkCenterRelListResponseDTO saveUpdateLocationWorkCenterRel(LocationWorkCenterRelSaveUpdateRequestDTO request) {
        LocationWorkCenterRelListResponseDTO response = new LocationWorkCenterRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GLocationWorkCenterRel> relListToSave = new ArrayList<>();
        List<String> duplicateWorkCenterList = new ArrayList<>();
        for (GLocationWorkCenterRel rel: request.getLocationWorkCenterRelList()) {
            GWorkCenter gWorkCenter = workCenterDAO.getWorkCenter(rel.getWorkCenter(), businessUnitList);
            if (isNull(gWorkCenter)) {
                response.setMessage("PLEASE_ENTER_WORK_CENTER");
                return response;
            }
            List<GLocationWorkCenterRel> duplicateCheck =  nonconformanceGeneralDAO.validateLocationWorkCenterRel(
                    rel.getLocateCode(), rel.getWorkCenter(), rel.getGLocationWorkCenterRelPk(),
                    businessUnitService.getAllChildrenOrParentBusinessUnits(rel.getBusinessUnit()));
            if (!isNull(duplicateCheck) && !duplicateCheck.isEmpty()) {
                duplicateWorkCenterList.add(rel.getWorkCenter());
                continue;
            }
            rel.setOrigBusinessUnit(gWorkCenter.getBusinessUnit());
            rel.setWhoModified(userInfo.getLoginId());
            rel.setDateModified(dateUtils.getCurrentUTCDate());
            relListToSave.add(rel);
        }
        nonconformanceGeneralDAO.saveOrUpdateObjects(relListToSave);
        LocationCodeListRequestDTO locationCodeListRequestDTO = new LocationCodeListRequestDTO();
        locationCodeListRequestDTO.setLocateCode(request.getLocateCode());
        locationCodeListRequestDTO.setBusinessUnit(request.getBusinessUnit());
        locationCodeListRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getLocationWorkCenterRelList(locationCodeListRequestDTO);
        response.setDuplicateWorkCenterList(duplicateWorkCenterList);
        return response;
    }

    public BaseDTO deleteLocationWorkCenterRel(LocationWorkCenterRelDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        nonconformanceGeneralDAO.deleteObject(request.getLocationWorkCenterRel());
        return response;
    }
}
