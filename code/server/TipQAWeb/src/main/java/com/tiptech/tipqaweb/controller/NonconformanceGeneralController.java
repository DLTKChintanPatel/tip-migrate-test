// LINT_TAG 48BF93445883E2CDA50BCACEF3894BDC99E10E9ED2FAEB5725E9D5208A4ECDD9
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DayOfWeekRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FactoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryOperationDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTaskCodeTemplateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTaskCodeTemplatelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanTemplateNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveNcTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.TemplateNameListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
import com.tiptech.tipqaservices.dto.FactoryDefectDataResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryDispCommentlRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryDispositionCommentDataResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryDispositionCommentRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryOperationRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryOperationRelSaveRequestDTO;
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
import com.tiptech.tipqaservices.service.NonconformanceGeneralService;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

/**
 *
 * @author Anand
 */
@RestController(value = "NonconformanceGeneralController")
public class NonconformanceGeneralController {

    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private NonconformanceGeneralService nonconformanceGeneralService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/ncGeneral/getContractList", method = RequestMethod.PUT)
    public @ResponseBody
    ContractListResponseDTO getContractList(@RequestBody ContractListRequestDTO req) {
        ContractListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToLocation953", "MDfrmContractToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getContractList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getContractLocationData", method = RequestMethod.PUT)
    public @ResponseBody
    ContractLocationDataResponseDTO getContractLocationData(@RequestBody ContractListRequestDTO req) {
        ContractLocationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getContractLocationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractLocationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveContractToLocationCode", method = RequestMethod.PUT)
    public @ResponseBody
    ContractLocationDataResponseDTO saveUpdateContractLocationData(@RequestBody ContractLocationRelSaveRequestDTO req) {
        ContractLocationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgContractLocationRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateContractLocationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractLocationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteContractToLocationCode", method = RequestMethod.PUT)
    public @ResponseBody
    ContractLocationDataResponseDTO deleteContractToLocationCode(@RequestBody ContractLocationRelDeleteRequestDTO req) {
        ContractLocationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteContractToLocationCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractLocationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getContractProgramData", method = RequestMethod.PUT)
    public @ResponseBody
    ContractProgramDataResponseDTO getContractProgramDatagetContractProgramData(@RequestBody ContractListRequestDTO req) {
        ContractProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getContractProgramData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveContractToProgramCode", method = RequestMethod.PUT)
    public @ResponseBody
    ContractProgramDataResponseDTO saveUpdateContractProgramData(@RequestBody ContractProgramRelSaveRequestDTO req) {
        ContractProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgContractProgramRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateContractProgramData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteContractToProgramCode", method = RequestMethod.PUT)
    public @ResponseBody
    ContractProgramDataResponseDTO deleteContractToProgramCode(@RequestBody ContractProgramRelDeleteRequestDTO req) {
        ContractProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmContractToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteContractToProgramCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ContractProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getDefectLocationList", method = RequestMethod.PUT)
    public @ResponseBody
    DefectLocationListResponseDTO getDefectLocationList(@RequestBody DefectLocationListRequestDTO req) {
        DefectLocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getDefectLocationList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectLocationListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getDefectLocationDefectData", method = RequestMethod.PUT)
    public @ResponseBody
    DefectLocationDefectDataResponseDTO getDefectLocationDefectData(@RequestBody DefectLocationListRequestDTO req) {
        DefectLocationDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getDefectLocationDefectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectLocationDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveDefectLocationToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    DefectLocationDefectDataResponseDTO saveUpdateDefectLocationDefectData(@RequestBody DefectLocationDefectRelSaveRequestDTO req) {
        DefectLocationDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgDefectLocationDefectRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateDefectLocationDefectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectLocationDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteDefectLocationToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    DefectLocationDefectDataResponseDTO deleteDefectLocationToDefectCode(@RequestBody DefectLocationDefectRelDeleteRequestDTO req) {
        DefectLocationDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteDefectLocationToDefectCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectLocationDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getTemplateNameList", method = RequestMethod.PUT)
    public @ResponseBody
    TemplateNameListResponseDTO getTemplateNameList(@RequestBody TemplateNameListRequestDTO req) {
        TemplateNameListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getTemplateNameList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TemplateNameListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getNcTaskPlanTemplateNameData", method = RequestMethod.PUT)
    public @ResponseBody
    NcTaskPlanTemplateNameResponseDTO getNcTaskPlanTemplateNameData(@RequestBody NcTaskPlanTemplateNameRequestDTO req) {
        NcTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getNcTaskPlanTemplateNameData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveNcTaskPlanTaskCodeTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    NcTaskPlanTemplateNameResponseDTO saveNcTaskPlanTaskCodeTemplate(@RequestBody NcTaskPlanTaskCodeTemplateSaveRequestDTO req) {
        NcTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getTaskPlanTemplateLowerData() != null) {
                    response = nonconformanceGeneralService.saveNcTaskPlanTaskCodeTemplate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteTaskCodeTemplateData", method = RequestMethod.PUT)
    public @ResponseBody
    NcTaskPlanTemplateNameResponseDTO deleteTaskCodeTemplateData(@RequestBody NcTaskPlanTaskCodeTemplatelDeleteRequestDTO req) {
        NcTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteTaskCodeTemplateData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveTaskPlanUpperData", method = RequestMethod.PUT)
    public @ResponseBody
    TemplateNameListResponseDTO saveTaskPlanUpperData(@RequestBody SaveNcTaskPlanTemplateUpperDTO req) {
        TemplateNameListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getTemplateName() != null) {
                    response = nonconformanceGeneralService.saveTaskPlanUpperData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TemplateNameListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteTaskPlanUpperData", method = RequestMethod.PUT)
    public @ResponseBody
    void deleteTaskPlanUpperData(@RequestBody NcTaskPlanTemplateNameDeleteRequestDTO req) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskPlanTemplates199"};
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
            nonconformanceGeneralService.deleteTaskPlanUpperData(req);
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }
    }
    
    @RequestMapping(value = "/ncGeneral/getDefectList", method = RequestMethod.PUT)
    public @ResponseBody
    DefectListResponseDTO getDefectList(@RequestBody DefectListRequestDTO req) {
        DefectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectToFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getDefectList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getDefectFactoryData", method = RequestMethod.PUT)
    public @ResponseBody
    DefectFactoryDataResponseDTO getDefectFactoryData(@RequestBody DefectListRequestDTO req) {
        DefectFactoryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectToFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getDefectFactoryData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectFactoryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveDefectToFactoryCode", method = RequestMethod.PUT)
    public @ResponseBody
    DefectFactoryDataResponseDTO saveUpdateDefectToFactoryData(@RequestBody DefectFactoryRelSaveRequestDTO req) {
        DefectFactoryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectToFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgFctryDfctRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateDefectToFactoryData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectFactoryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteDefectToFactoryCode", method = RequestMethod.PUT)
    public @ResponseBody
    DefectFactoryDataResponseDTO deleteDefectToFactoryCode(@RequestBody DefectFactoryRelDeleteRequestDTO req) {
        DefectFactoryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectToFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteDefectToFactoryCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DefectFactoryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getFactoryList", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryListResponseDTO getFactoryList(@RequestBody FactoryListRequestDTO req) {
        FactoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToDefect953" , "NCfrmFactoryToDispCmnts199", "MDfrmFactoryToOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.validate()) {
                    response = nonconformanceGeneralService.getFactoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getFactoryDefectData", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDefectDataResponseDTO getFactoryDefectData(@RequestBody FactoryListRequestDTO req) {
        FactoryDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getFactoryDefectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveFactoryToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDefectDataResponseDTO saveUpdateFactoryToDefect(@RequestBody DefectFactoryRelSaveRequestDTO req) {
        FactoryDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToDefect953"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgFctryDfctRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateFactoryToDefect(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteFactoryToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDefectDataResponseDTO deleteFactoryToDefectCode(@RequestBody DefectFactoryRelDeleteRequestDTO req) {
        FactoryDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteFactoryToDefectCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getFactoryOperationData", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryOperationDataResponseDTO getFactoryOperationData(@RequestBody FactoryListRequestDTO req) {
        FactoryOperationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getFactoryOperationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryOperationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveFactoryToOperationCode", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryOperationDataResponseDTO saveUpdateFactoryToOperation(@RequestBody FactoryOperationRelSaveRequestDTO req) {
        FactoryOperationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgFactoryOperationRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateFactoryToOperation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryOperationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteFactoryToOperationCode", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryOperationDataResponseDTO deleteFactoryToOperationCode(@RequestBody FactoryOperationRelDeleteRequestDTO req) {
        FactoryOperationDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactoryToOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteFactoryToOperationCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryOperationDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getProcessList", method = RequestMethod.PUT)
    public @ResponseBody
    ProcessListResponseDTO getProcessList(@RequestBody ProcessListRequestDTO req) {
        ProcessListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcessToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getProcessList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProcessListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getProcessDefectData", method = RequestMethod.PUT)
    public @ResponseBody
    ProcessDefectDataResponseDTO getProcessDefectData(@RequestBody ProcessListRequestDTO req) {
        ProcessDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcessToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getProcessDefectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProcessDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveProcessToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProcessDefectDataResponseDTO saveUpdateProcessToDefectData(@RequestBody ProcessDefectRelSaveRequestDTO req) {
        ProcessDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcessToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgProcessToDefectRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateProcessToDefectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProcessDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteProcessToDefectCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProcessDefectDataResponseDTO deleteProcessToDefectCode(@RequestBody ProcessDefectRelDeleteRequestDTO req) {
        ProcessDefectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcessToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteProcessToDefectCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProcessDefectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getProgramList", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramListResponseDTO getProgramList(@RequestBody ProgramListRequestDTO req) {
        ProgramListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToProject953", "NCfrmNcProgramToLogin199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getProgramList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getProgramProjectData", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramProjectDataResponseDTO getProgramProjectData(@RequestBody ProgramListRequestDTO req) {
        ProgramProjectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToProject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getProgramProjectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramProjectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveProgramToProjectCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramProjectDataResponseDTO saveUpdateProgramToProjectData(@RequestBody ProgramProjectRelSaveRequestDTO req) {
        ProgramProjectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToProject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgProgramProjectRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateProgramToProjectData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramProjectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteProgramToProjectCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramProjectDataResponseDTO deleteProgramToProjectCode(@RequestBody ProgramProjectRelDeleteRequestDTO req) {
        ProgramProjectDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToProject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteProgramToProjectCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramProjectDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getProjectList", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectListResponseDTO getProjectList(@RequestBody ProjectListRequestDTO req) {
        ProjectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProLog199", "MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.validate()) {
                    response = nonconformanceGeneralService.getProjectList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getProjectProgramData", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectProgramDataResponseDTO getProjectProgramData(@RequestBody ProjectListRequestDTO req) {
        ProjectProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getProjectProgramData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveProjectToProgramCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectProgramDataResponseDTO saveUpdateProjectToProgramData(@RequestBody ProjectProgramRelSaveRequestDTO req) {
        ProjectProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgProjectProgramRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateProjectToProgramData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteProjectToProgramCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectProgramDataResponseDTO deleteProjectToProgramCode(@RequestBody ProjectProgramRelDeleteRequestDTO req) {
        ProjectProgramDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteProjectToProgramCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectProgramDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getProgramNcrApprovalData", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramNcrApprovalDataResponseDTO getProgramNcrApprovalData(@RequestBody ProgramListRequestDTO req) {
        ProgramNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProgramToLogin199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getProgramCode() != null && req.validate()) {
                    response = nonconformanceGeneralService.getProgramNcrApprovalData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveProgramToNcrApprovalCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramNcrApprovalDataResponseDTO saveUpdateProgramNcrApprovalCodeData(@RequestBody ProgramNcrApprovalRelSaveRequestDTO req) {
        ProgramNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProgramToLogin199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getNcProgramToLoginRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateProgramNcrApprovalCodeData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteProgramToNcrApprovalCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProgramNcrApprovalDataResponseDTO deleteProgramToNcrApprovalCode(@RequestBody ProgramNcrApprovalRelDeleteRequestDTO req) {
        ProgramNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProgramToLogin199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteProgramToNcrApprovalCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProgramNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getProjectNcrApprovalData", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectNcrApprovalDataResponseDTO getProjectNcrApprovalData(@RequestBody ProjectListRequestDTO req) {
        ProjectNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProLog199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getProject() != null && req.validate()) {
                    response = nonconformanceGeneralService.getProjectNcrApprovalData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveProjectToNcrApprovalCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectNcrApprovalDataResponseDTO saveUpdateProjectToNcrApprovalCode(@RequestBody ProjectNcrApprovalRelSaveRequestDTO req) {
        ProjectNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProLog199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getNcProjectToLoginRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateProjectToNcrApprovalCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteProjectToNcrApprovalCode", method = RequestMethod.PUT)
    public @ResponseBody
    ProjectNcrApprovalDataResponseDTO deleteProjectToNcrApprovalCode(@RequestBody ProjectNcrApprovalRelDeleteRequestDTO req) {
        ProjectNcrApprovalDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProLog199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteProjectToNcrApprovalCode(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProjectNcrApprovalDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getFactoryDispCommentsData", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDispositionCommentDataResponseDTO getFactoryDispCommentsData(@RequestBody FactoryListRequestDTO req) {
        FactoryDispositionCommentDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmFactoryToDispCmnts199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getFactoryCode() != null && req.validate()) {
                    response = nonconformanceGeneralService.getFactoryDispCommentsData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDispositionCommentDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveFactoryToDispComment", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDispositionCommentDataResponseDTO saveUpdateFactoryToDispComment(@RequestBody FactoryDispositionCommentRelSaveRequestDTO req) {
        FactoryDispositionCommentDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmFactoryToDispCmnts199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgFactoryDispositionRel() != null) {
                    response = nonconformanceGeneralService.saveUpdateFactoryToDispComment(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDispositionCommentDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteFactoryToDispositionComment", method = RequestMethod.PUT)
    public @ResponseBody
    FactoryDispositionCommentDataResponseDTO deleteFactoryToDispositionComment(@RequestBody FactoryDispCommentlRelDeleteRequestDTO req) {
        FactoryDispositionCommentDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmFactoryToDispCmnts199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteFactoryToDispositionComment(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FactoryDispositionCommentDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
        
    @RequestMapping(value = "/getDayOfWeekData", method = RequestMethod.PUT)
    public @ResponseBody
    DayOfWeekDataResponseDTO getDayOfWeekData(@RequestBody DayOfWeekRequestDTO req) {
        DayOfWeekDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDayOfWeek953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getBusinessUnit() != null) {
                    response = nonconformanceGeneralService.getDayOfWeekData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DayOfWeekDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteDayData", method = RequestMethod.PUT)
    public @ResponseBody
    DayOfWeekDataResponseDTO deleteDayData(@RequestBody DeleteDayOfWeekRequestDTO req) {
        DayOfWeekDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDayOfWeek953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteDayData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DayOfWeekDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/saveDayData", method = RequestMethod.PUT)
    public @ResponseBody
    DayOfWeekDataResponseDTO saveGAgeHoursData(@RequestBody SaveDayOfWeekRequestDTO req) {
        DayOfWeekDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDayOfWeek953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getgAgeHours() != null) {
                    response = nonconformanceGeneralService.saveGAgeHoursData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DayOfWeekDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/getNcListForEsca", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformListResponseDTO getNcListForEsca(@RequestBody NcListEscalationRequestDTO req) {
        NonconformListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcEscalation199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getBusinessUnit() != null) {
                    response = nonconformanceGeneralService.getNcListForEsca(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NonconformListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ncGeneral/saveEscalationData", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformListResponseDTO saveEscalationData(@RequestBody SaveEscalationDataRequestDTO req) {
        NonconformListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcEscalation199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (!isNull(req.getNonconform())) {
                    response = nonconformanceGeneralService.saveEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NonconformListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getLocationFactoryRelList", method = RequestMethod.PUT)
    public @ResponseBody
    LocationFactoryRelListResponseDTO getLocationFactoryRelList(@RequestBody LocationCodeListRequestDTO req) {
        LocationFactoryRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToFactoryCode953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getLocationFactoryRelList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new LocationFactoryRelListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveUpdateLocationFactoryRel", method = RequestMethod.PUT)
    public @ResponseBody
    LocationFactoryRelListResponseDTO saveUpdateLocationFactoryRel(@RequestBody LocationFactoryRelSaveUpdateRequestDTO req) {
        LocationFactoryRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToFactoryCode953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.saveUpdateLocationFactoryRel(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new LocationFactoryRelListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteLocationFactoryRel", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteLocationFactoryRel(@RequestBody LocationFactoryRelDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToFactoryCode953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteLocationFactoryRel(req);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new BaseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/getLocationWorkCenterRelList", method = RequestMethod.PUT)
    public @ResponseBody
    LocationWorkCenterRelListResponseDTO getLocationWorkCenterRelList(@RequestBody LocationCodeListRequestDTO req) {
        LocationWorkCenterRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToWorkCenter953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.getLocationWorkCenterRelList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new LocationWorkCenterRelListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/saveUpdateLocationWorkCenterRel", method = RequestMethod.PUT)
    public @ResponseBody
    LocationWorkCenterRelListResponseDTO saveUpdateLocationWorkCenterRel(@RequestBody LocationWorkCenterRelSaveUpdateRequestDTO req) {
        LocationWorkCenterRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToWorkCenterCode953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new LocationWorkCenterRelListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ncGeneral/deleteLocationWorkCenterRel", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteLocationWorkCenterRel(@RequestBody LocationWorkCenterRelDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocationToWorkCenterCode953"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceGeneralService.deleteLocationWorkCenterRel(req);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new BaseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
