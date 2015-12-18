//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcType;

public class NCTypeDTO {
    private String mustEnterClosureComment;
    private String autoCloseAfterTaskPlan;
    private String restrictCls;
    private String notifyAuthorWhenCls;

    public NCTypeDTO(NcType ncType){
        if (ncType != null){
            this.mustEnterClosureComment = ncType.getMustEnterClosureComment();
            this.autoCloseAfterTaskPlan = ncType.getAutoCloseAfterTaskPlan();
            this.restrictCls = ncType.getRestrictCls();
            this.notifyAuthorWhenCls = ncType.getNotifyAuthorWhenCls();
        }
    }
    
    public String getMustEnterClosureComment() {
        return mustEnterClosureComment;
    }

    public void setMustEnterClosureComment(String mustEnterClosureComment) {
        this.mustEnterClosureComment = mustEnterClosureComment;
    }

    public String getAutoCloseAfterTaskPlan() {
        return autoCloseAfterTaskPlan;
    }

    public void setAutoCloseAfterTaskPlan(String autoCloseAfterTaskPlan) {
        this.autoCloseAfterTaskPlan = autoCloseAfterTaskPlan;
    }

    public String getRestrictCls() {
        return restrictCls;
    }

    public void setRestrictCls(String restrictCls) {
        this.restrictCls = restrictCls;
    }

    public String getNotifyAuthorWhenCls() {
        return notifyAuthorWhenCls;
    }

    public void setNotifyAuthorWhenCls(String notifyAuthorWhenCls) {
        this.notifyAuthorWhenCls = notifyAuthorWhenCls;
    }
}
