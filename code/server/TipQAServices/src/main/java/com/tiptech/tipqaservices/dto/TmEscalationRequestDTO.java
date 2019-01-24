// LINT_TAG 6C592732D627539EC6BC046A4EE4853B3376B614F00372DF2D037761B174A431
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.Date;


public class TmEscalationRequestDTO extends BaseRequestDTO{
    private String skillLevel;
    private String loginid;
    private Date nextEscDateFrom;
    private Date nextEscDateTo;

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setNextEscDateFrom(Date nextEscDateFrom) {
        this.nextEscDateFrom = nextEscDateFrom;
    }

    public void setNextEscDateTo(Date nextEscDateTo) {
        this.nextEscDateTo = nextEscDateTo;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public String getLoginid() {
        return loginid;
    }

    public Date getNextEscDateFrom() {
        return nextEscDateFrom;
    }

    public Date getNextEscDateTo() {
        return nextEscDateTo;
    }
}
