// LINT_TAG 805F81A585B58801870D09258122A3856462489ADBB75E9DEE264C96E3A8F166
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.TipUtils;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author mob
 */
public class AgentLogDTO {
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date logDate;
    private String logTrace;
    
    public AgentLogDTO(Object[] queryResult) throws SQLException, IOException {
        this.logDate = (Date)queryResult[0];
        this.logTrace = TipUtils.clobToString(queryResult[1]);
    }

    public Date getLogDate() {
        return logDate;
    }

    public void setLogDate(Date logDate) {
        this.logDate = logDate;
    }

    public String getLogTrace() {
        return logTrace;
    }

    public void setLogTrace(String logTrace) {
        this.logTrace = logTrace;
    }
    
    
}
