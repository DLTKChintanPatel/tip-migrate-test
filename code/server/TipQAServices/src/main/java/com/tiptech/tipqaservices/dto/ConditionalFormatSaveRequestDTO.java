// LINT_TAG CA707318CCAB649A8DBB7F0CFFAFE82A11B4BC066FBC8527459309CB5496D62D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class ConditionalFormatSaveRequestDTO extends RequestDTO {

    private Boolean isNew;
    private String formatName;
    private String moduleType;
    private String enabled;
    private String fillColor;
    private String textColor;
    private String sendEmail;
    private String sendSms;
    private String recipients;
    private String conditions;
    private long conditionalFormatId;
    
    private List<ConditionalFormatEmailRecipient> recipientList;

    public ConditionalFormatSaveRequestDTO() {
        isNew = Boolean.FALSE;
    }

    public List<ConditionalFormatEmailRecipient> getRecipientList() {
        return recipientList;
    }

    public void setRecipientList(
            List<ConditionalFormatEmailRecipient> recipientList) {
        this.recipientList = recipientList;
    }
    
    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

    public String getFormatName() {
        return formatName;
    }

    public void setFormatName(String formatName) {
        this.formatName = formatName;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getEnabled() {
        return enabled;
    }

    public void setEnabled(String enabled) {
        this.enabled = enabled;
    }

    public String getFillColor() {
        return fillColor;
    }

    public void setFillColor(String fillColor) {
        this.fillColor = fillColor;
    }

    public String getTextColor() {
        return textColor;
    }

    public void setTextColor(String textColor) {
        this.textColor = textColor;
    }

    public String getSendEmail() {
        return sendEmail;
    }

    public void setSendEmail(String sendEmail) {
        this.sendEmail = sendEmail;
    }

    public String getSendSms() {
        return sendSms;
    }

    public void setSendSms(String sendSms) {
        this.sendSms = sendSms;
    }

    public String getRecipients() {
        return recipients;
    }

    public void setRecipients(String recipients) {
        this.recipients = recipients;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public void setConditionalFormatId(long conditionalFormatId) {
        this.conditionalFormatId = conditionalFormatId;
    }

    public long getConditionalFormatId() {
        return conditionalFormatId;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if( StringUtils.isEmpty(formatName)) {
            message = addMessage(message, "\nFormat Name : ");
            message.append(formatName);
        }
        if( StringUtils.isEmpty(moduleType)) {
            message = addMessage(message, "\nModule Type : ");
            message.append(moduleType);
        }
        if( StringUtils.isEmpty(conditions)) {
            message = addMessage(message, "\nConditions : ");
            message.append(conditions);
        }
        return message;
    }

}
