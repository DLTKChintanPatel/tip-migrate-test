// LINT_TAG 5C1E74AB85009CCEC663DE32179CBD35CFEBC0A94D12F98A3AD3CB37E99BDA78
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.Transient;
import jakarta.xml.bind.annotation.XmlRootElement;
import java.io.IOException;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * @author mob
 */
@MappedSuperclass
@XmlRootElement(name = "StgBase")
public class StgBase extends DomainBase {

    @Transient
    private EnumTypes.AGENT_STAT agentStat;

    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    protected String businessUnit;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "TRANS_TYPE", nullable = false, length = 1)
    private String transType;
    @Column(name = "ERROR_CODE")
    private Integer errorCode;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "ERROR_MSG", columnDefinition = "CLOB", nullable = true)
    private Clob errorMsgClob;

    @Transient
    private String errorMsg;
    private static Map<String, List<ClassProperties> > savedClassProperties = new HashMap<>();
    final static Logger logger = LogManager.getLogger(StgBase.class);

    public StgBase() {
        setAgentStat(EnumTypes.AGENT_STAT.SUCCESS);
    }

    public void generateDefaultValues(AgentInfoDTO agentInfo) {
        this.setTransType("A");
        this.setrStatus("A");
        this.setBusinessUnit(agentInfo.getBusinessUnit());
    }

    public String validate(String propName, String value, int length, boolean required, long logId,
                           AgentInfoDTO agentInfo, AgentLog agentLog, Date currentTime,
                           List<AgentLogDTO> list) throws SQLException, IOException {
        String response = value;

        try {
            if (StringHelper.isNullorEmpty(value) && required) {
                setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
                AgentLogDTO agentLogDto = new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR.getValue(),
                        "NULL value not allowed for property: " + propName, currentTime);
                agentLogDto.setAgentInfo(agentInfo);
                list.add(agentLogDto);
            } else if (!StringHelper.isNullorEmpty(value) && value.length() > length) {
                setAgentStat(EnumTypes.AGENT_STAT.WARNING);
                value = value.trim();
                int subStringLength = Math.min(length, value.length());
                response = value.substring(0, subStringLength);
                logger.trace(String.format("Trimming value for property '%s' from '%s' to => '%s'", propName, value, response));
                AgentLogDTO agentLogDto = new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING.getValue(),
                        String.format("Trimming value for property '%s' from '%s' to '%s'", propName, value, response),
                        currentTime);
                agentLogDto.setAgentInfo(agentInfo);
                list.add(agentLogDto);
            }
        } catch (Exception ex) {
            AgentLogDTO agentLogDto = new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "StgBase.validate Exception: " + ex.getMessage(), currentTime);
            agentLogDto.setAgentInfo(agentInfo);
            list.add(agentLogDto);
            logger.error("StgBase.Validation Exception ", ex);
        }

        return response;
    }

    public void validateAllStringColumns(ClassValidationDTO classValidationDTO) {
        try {
            Object obj = classValidationDTO.getObject();
            List<ClassProperties> columnProperties = getColumnPropertyForObject(classValidationDTO);
            Method sourceMethods[] = obj.getClass().getMethods();
            List<String> sourceObjectProperties = getObjectProperties(obj);
            Map<String, Method> mapSourcePropToGetterMethod = getPropToMethod(sourceObjectProperties, sourceMethods,
                    "get");
            Map<String, Method> mapSourcePropToSetterMethod = getPropToMethod(sourceObjectProperties, sourceMethods,
                    "set");
            for (ClassProperties columnProperty : columnProperties) {
                Object temp = mapSourcePropToGetterMethod.get(columnProperty.getPropertyName()).invoke(obj);
                if(temp != null) {
                    mapSourcePropToSetterMethod.get(columnProperty.getPropertyName()).invoke(obj,
                            validate(columnProperty.getColumnName(), temp.toString(),
                                    columnProperty.getLength(), columnProperty.getIsRequired(), classValidationDTO.getLogId(), classValidationDTO.getAgentInfo(),
                                    classValidationDTO.getAgentLog(), classValidationDTO.getCurrentTime(), classValidationDTO.getLogs()
                            ));
                } else {
                    validate(columnProperty.getColumnName(), null,
                            columnProperty.getLength(), columnProperty.getIsRequired(), classValidationDTO.getLogId(), classValidationDTO.getAgentInfo(),
                            classValidationDTO.getAgentLog(), classValidationDTO.getCurrentTime(), classValidationDTO.getLogs()
                    );
                }

            }
        } catch (Exception ex) {
            setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            AgentLogDTO agentLogDto = new AgentLogDTO(classValidationDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "StgBase.validateAllStringColumns Exception: " + ex.getMessage(), classValidationDTO.getCurrentTime());
            agentLogDto.setAgentInfo(classValidationDTO.getAgentInfo());
            classValidationDTO.getLogs().add(agentLogDto);

            logger.error("StgBase.validateAllStringColumns Exception ", ex);
        }
    }

    public Map<String, Method> getPropToMethod(List<String> properties, Method methods[], String methodType) throws Exception {
        Map<String, Method> result = new HashMap<>();
        String methodName;
        methodType = methodType.substring(0, 3);
        for (String prop : properties) {
            for (Method method : methods) {
                methodName = method.getName();
                if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                    result.put(prop, method);
                    break;
                }
            }
        }
        return result;
    }

    public List<String> getObjectProperties(Object obj) throws Exception {
        List<String> result = new ArrayList<>();
        Class curClass = obj.getClass();
        while (!curClass.getSimpleName().equals("Object")) {
            Field[] fields = curClass.getDeclaredFields();
            for (Field field : fields) {
                result.add(field.getName());
            }
            curClass = curClass.getSuperclass();
        }
        return result;
    }

    private List<ClassProperties> getColumnPropertyForObject(ClassValidationDTO classValidationDTO) throws Exception {
        Object object = classValidationDTO.getObject();
        List<ClassProperties> classProperties = new ArrayList<>();
        String keyForObject = generateKeyForClassPropertes(classValidationDTO.getAgentInfo(),
                object.getClass().getSimpleName());
        if (savedClassProperties.containsKey(keyForObject)) {
            return savedClassProperties.get(keyForObject);
        }

        Class<?> curClass = object.getClass();
        while (curClass != null && !Object.class.equals(curClass)) {
            for (Field field : curClass.getDeclaredFields()) {
                if (!String.class.equals(field.getType())) continue;
                if (field.isAnnotationPresent(Transient.class)) continue;
                Column col = field.getAnnotation(Column.class);
                if (col == null) continue;

                String propertyName = field.getName();
                if (classValidationDTO.getPropertiesToSkip() != null &&
                        classValidationDTO.getPropertiesToSkip().contains(propertyName)) continue;

                String columnName = col.name().isEmpty() ? propertyName.toUpperCase() : col.name();
                int length = col.length();
                boolean required = !col.nullable();
                if (classValidationDTO.getNotNullProperties() != null) {
                    required = required || classValidationDTO.getNotNullProperties().contains(propertyName);
                }
                classProperties.add(new ClassProperties(propertyName, columnName, length, required));
            }
            curClass = curClass.getSuperclass();
        }

        savedClassProperties.put(keyForObject, classProperties);
        return classProperties;
    }

    String generateKeyForClassPropertes(AgentInfoDTO agentInfoDTO, String domainBaseName) {
        String key = "";
        key = (agentInfoDTO.getMrpType() == null ? "" : agentInfoDTO.getMrpType()) +
                (agentInfoDTO.getAgentType() == null ? "" : agentInfoDTO.getAgentType()) +
                    domainBaseName;
        return key;
    }
    public String validate(String propName, String value, int length, boolean required, long logId,
                           AgentInfoDTO agentInfo, AgentLog agentLog) throws SQLException, IOException {
        String response = value;

        try {
            if (StringHelper.isNullorEmpty(value) && required) {
                setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "NULL value not allowed for property: " + propName);
            } else if (!StringHelper.isNullorEmpty(value) && value.length() > length) {
                setAgentStat(EnumTypes.AGENT_STAT.WARNING);
                response = value.substring(0, length - 1);
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                        String.format("Trimming value for property '%s' from '%s' to '%s'", propName, value, response));
            }
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "StgBase.validate Exception: " + e.getMessage(), stackTrace);
        }

        return response;
    }

    public EnumTypes.AGENT_STAT getAgentStat() {
        return agentStat;
    }

    public void setAgentStat(EnumTypes.AGENT_STAT agentStat) {
        this.agentStat = agentStat;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public Integer getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Integer errorCode) {
        this.errorCode = errorCode;
    }

    public String getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(String errorMsg) throws SQLException {
        this.errorMsg = errorMsg;
        this.errorMsgClob = stringToClob(errorMsg);
    }

    public Clob getErrorMsgClob() {
        return errorMsgClob;
    }

    public void setErrorMsgClob(Clob errorMsgClob) throws SQLException {
        this.errorMsgClob = errorMsgClob;
        this.errorMsg = clobToString(errorMsgClob);
    }

    public Long convertBigDecimalToLong(Object value) {

        if (value == null) {
            return null;
        }

        BigDecimal convertedValue = (BigDecimal) value;
        return convertedValue.longValue();
    }

    public Long convertToLong(Object object) {
        if (object == null) {
            return null;
        }
        String objectValue = String.valueOf(object);
        String longValue = objectValue.split("\\.")[0];
        return Long.parseLong(longValue);
    }

    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clob) throws SQLException {
        if(clob == null || clob.length() == 0) {
            return "";
        }
        long length = clob.length();
        // Safe to read the CLOB
        return clob.getSubString(1, (int) length);
    }
}
