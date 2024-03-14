// LINT_TAG B70E7C7E0D6C3A07611ED1DB30245455CFD7DA83A08397B6647DA60586333C87
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalField;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.domain.ConditionalOpGroup;
import com.tiptech.tipqadatamodel.domain.ConditionalOperation;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.dto.ConditionalFieldDTO;
import com.tiptech.tipqadatamodel.dto.ConditionalFormatEmailRecipientDTO;
import com.tiptech.tipqadatamodel.dto.ConditionalOperationDTO;
import com.tiptech.tipqadatamodel.dto.QueryChoiceDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ConditionalFormatDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatListRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatListResultDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatSetupResultDTO;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Paul
 */
@Service(value = "ConditionalFormatService")
@Scope("singleton")
public class ConditionalFormatService {

    final static Logger logger = LogManager.getLogger(ConditionalFormatService.class);

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ZGlobalIdDAO globalIdDAO;

    @Autowired
    private ConditionalFormatEmailHistoryDAO emailHistoryDAO;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    private Map<String, List<ConditionalFormatEmailRecipientDTO>>
            getRecipientMap(String userId, String moduleId, String businessUnit) {
        List<ConditionalFormatEmailRecipientDTO> emailRList
                = conditionalFormatDAO.getEmailRecipientListDTO(userId, moduleId, businessUnit);

        Map<String, List<ConditionalFormatEmailRecipientDTO>> recipientMap
                = new HashMap<>();

        emailRList.forEach((item) -> {
            String key = String.format("%s_%s_%s",
                    item.getOwnerId(),
                    item.getModuleType(),
                    item.getFormatName());

            if (!recipientMap.containsKey(key)) {
                recipientMap.put(key, new ArrayList<>());
            }

            List<ConditionalFormatEmailRecipientDTO> currentList
                    = recipientMap.get(key);
            currentList.add(item);
        });
        return recipientMap;
    }

    private Map<String, List<ConditionalFormatEmailRecipientDTO>> getRecipientMap(String userId, String moduleId) {
        String businessUnit = userInfo.getBusinessUnit();
        return getRecipientMap(userId, moduleId, businessUnit);
    }

    public ConditionalFormatListResultDTO getList(ConditionalFormatListRequestDTO request) throws Throwable {
        ConditionalFormatListResultDTO response = new ConditionalFormatListResultDTO();

        String userId = userInfo.getLoginId();
        List<ConditionalFormat> result = conditionalFormatDAO.getList(userId, request.getModuleType());

        response.setRecipientList(getRecipientMap(userId, request.getModuleType()));

        response.setList(result);
        return response;
    }

    public ConditionalFormatSetupResultDTO getSetup(ConditionalFormatListRequestDTO request) throws Throwable {
        ConditionalFormatSetupResultDTO response = new ConditionalFormatSetupResultDTO();

        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if (userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }

        List<ConditionalField> cfTemp = conditionalFormatDAO.getFields(request.getModuleType());
        Set<String> og = new HashSet<>();
        List<ConditionalFieldDTO> cfList = new ArrayList<>();
        for (ConditionalField cf : cfTemp) {
            ConditionalFieldDTO dto = new ConditionalFieldDTO();
            dto.setId(cf.getId());
            dto.setDisplayKey(cf.getDisplayKey());
            og.add(cf.getOpGroupName());
            dto.setOpGroupName(cf.getOpGroupName());
            cfList.add(dto);
        }
        response.setFields(cfList);

        List<ConditionalOperationDTO> top = new ArrayList<>();
        List<String> ogl = new ArrayList<>(og);
        List<ConditionalOpGroup> ogList = conditionalFormatDAO.getOpGroups(ogl);
        for (ConditionalOpGroup cog : ogList) {
            // Query? get Choices...
            List<QueryChoiceDTO> choices = null;
            if (StringUtils.isNotEmpty(cog.getQuery())) {
                choices = conditionalFormatDAO.getChoices(cog.getQuery(), buList, request.getModuleType());
            }

            // get Ops
            List<ConditionalOperation> copList = conditionalFormatDAO.getOperations(cog.getName());
            for (ConditionalOperation cop : copList) {
                ConditionalOperationDTO copdto = new ConditionalOperationDTO();
                copdto.setId(cop.getId());
                copdto.setDisplayKey(cop.getDisplayKey());
                copdto.setOpGroupName(cop.getOpGroupName());
                copdto.setValueType(cop.getValueType());
                copdto.setValueAllowed(cop.getValueAllowed());
                if (choices != null && cop.getValueType().contains("choice")) {
                    copdto.setChoices(choices);
                }
                top.add(copdto);
            }
        }

        response.setOperations(top);

        return response;
    }

    public ConditionalFormatListResultDTO save(
            ConditionalFormatSaveRequestDTO request) throws Throwable {
        ConditionalFormatListResultDTO response
                = new ConditionalFormatListResultDTO();

        String userId = userInfo.getLoginId();
        ConditionalFormat format = new ConditionalFormat();
        format.setOwnerId(userId);
        format.setConditionalFormatId(request.getConditionalFormatId());
        format.setFormatName(request.getFormatName());
        format.setModuleType(request.getModuleType());
        if (StringUtils.isNotEmpty(request.getEnabled())) {
            format.setEnabled(request.getEnabled());
        } else {
            format.setEnabled("T");
        }
        format.setFillColor(request.getFillColor());
        format.setTextColor(request.getTextColor());
        format.setSendEmail(request.getSendEmail());
        format.setSendSms(request.getSendSms());
        
        if (StringUtils.isNotEmpty(request.getNotifiTemplt()) && (EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER.getValue().equals(request.getModuleType()) 
                || EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION.getValue().equals(request.getModuleType()) 
                || EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION.getValue().equals(request.getModuleType()) 
                || EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.SFE_SHOP_FLOOR_LIST.getValue().equals(request.getModuleType()))) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(EnumTypes.COMMON_BUSINESS_UNITS.UNSPECIFIC_BU.getValue()); //hard coded bu of "???" as conditional-format notification template is not bu specific
            GNotificationTemplate template = notificationTemplateDAO.getNotificationTemplate(request.getNotifiTemplt(), 
                    EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE.getValue(), businessUnitList);
            
            if (template == null) {
                throw new Exception("INVALID_NOTIFICATION_TEMPLATE");
            }

            format.setNotifiTemplt(request.getNotifiTemplt());
        }
        if (StringUtils.isNotEmpty(request.getRecipients())) {
            format.setRecipients(request.getRecipients());
        } else {
            format.setRecipients(userId);
        }
        format.setConditions(request.getConditions());

        ConditionalFormat conditionalFormat = conditionalFormatDAO.getSingle(userId, request.getFormatName(), request.getModuleType());
        long conditionalFormatId = 0;
        boolean isConditionChanged = false;
        if (conditionalFormat != null) {
            conditionalFormatId = conditionalFormat.getConditionalFormatId();
            isConditionChanged = !conditionalFormat.getConditions().equals(request.getConditions());
        }
        
        if (request.getIsNew() && conditionalFormatId == 0) {
            format.setConditionalFormatId(globalIdDAO.getNextId("CONDITIONAL_FORMAT_KEY"));
        }
        boolean isSuccess = conditionalFormatDAO.save(request.getIsNew(), format);
        if (isSuccess && isConditionChanged) {
            emailHistoryDAO.deleteAllHistoryByFormatId(conditionalFormatId, null);
        }
        
        List<ConditionalFormatEmailRecipient> originalList = conditionalFormatDAO
                .getEmailRecipientList(userId, request.getFormatName(), request.getModuleType());

        List<ConditionalFormatEmailRecipient> toBeDeleted = new ArrayList<>();
        List<ConditionalFormatEmailRecipient> toBeAdded = new ArrayList<>();
        
        if ("T".equals(request.getSendEmail())) {
            List<ConditionalFormatEmailRecipient> updatedList = request.getRecipientList();
            for (ConditionalFormatEmailRecipient item : originalList) {
                if (updatedList.stream().noneMatch(e -> e.getLoginId().equals(item.getLoginId()))) {
                    toBeDeleted.add(item);
                }
            }
            if (toBeDeleted.size() > 0) {
                conditionalFormatDAO.deleteObjects(toBeDeleted);
            }
            
            for (ConditionalFormatEmailRecipient item : updatedList) {
                if (originalList.stream().noneMatch(e -> e.getLoginId().equals(item.getLoginId()))) {
                    item.setDateRevised(dateUtils.getCurrentUTCDate());
                    item.setRevisedBy(userId);
                    item.setModuleType(request.getModuleType());
                    item.setFormatName(request.getFormatName());
                    item.setOwnerId(userId);
                    
                    toBeAdded.add(item);
                }
            }
            if (toBeAdded.size() > 0) {
                conditionalFormatDAO.saveOrUpdateObjects(toBeAdded);
            }
        } else if (originalList.size() > 0) {
            conditionalFormatDAO.deleteObjects(originalList);
        }

        response.setRecipientList(getRecipientMap(userId, request.getModuleType()));

        List<ConditionalFormat> result = conditionalFormatDAO.getList(userId, request.getModuleType());
        response.setList(result);
        return response;
    }

    public ConditionalFormatListResultDTO delete(ConditionalFormatDeleteRequestDTO request) throws Throwable {
        ConditionalFormatListResultDTO response = new ConditionalFormatListResultDTO();

        String userId = userInfo.getLoginId();
        ConditionalFormat conditionalFormat = conditionalFormatDAO.getSingle(userId, request.getFormatName(), request.getModuleType());
        long conditionalFormatId = conditionalFormat != null ? conditionalFormat.getConditionalFormatId() : 0;
        boolean res = conditionalFormatDAO.delete(userId, request.getFormatName(), request.getModuleType());
        if (res) {
            emailHistoryDAO.deleteAllHistoryByFormatId(conditionalFormatId, null);
        }
        else  {
            response.setMessage("CONDFORMAT_DELETE_FAIL");
            return response;
        }
        response.setRecipientList(getRecipientMap(userId, request.getModuleType()));
        List<ConditionalFormat> result = conditionalFormatDAO.getList(userId, request.getModuleType());
        response.setList(result);
        return response;
    }

}
