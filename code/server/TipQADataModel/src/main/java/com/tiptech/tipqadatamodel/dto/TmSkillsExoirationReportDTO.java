// LINT_TAG ED727A6F73637F94BB8FA66FE36C80877D60D160D18B6D8ED9750E926039212B
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class TmSkillsExoirationReportDTO {
    private String groupBy;
    private List<TmSkillsExpirationReportSubGroupDTO> skillsExpirationGroup;

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public List<TmSkillsExpirationReportSubGroupDTO> getSkillsExpirationGroup() {
        return skillsExpirationGroup;
    }

    public void setSkillsExpirationGroup(List<TmSkillsExpirationReportSubGroupDTO> skillsExpirationGroup) {
        this.skillsExpirationGroup = skillsExpirationGroup;
    }
}
