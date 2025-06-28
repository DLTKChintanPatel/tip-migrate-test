// LINT_TAG 1BE3276EB882AF1198B8EE2AD9BDD51FED8B04BACA60C0C384305F14A9477F46
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIFirstArticleRequestDTO extends RequestDTO {
    
    private Long risn;
    private String businessUnit;
    private RiFirstArticle riFirstArticle;
    private String scopeMemoText;
    private boolean scopeMemoChanged;
    private List<RiFirstArticleTransact> riFaTrans;

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public RiFirstArticle getRiFirstArticle() {
        return riFirstArticle;
    }

    public void setRiFirstArticle(RiFirstArticle riFirstArticle) {
        this.riFirstArticle = riFirstArticle;
    }

    public String getScopeMemoText() {
        return scopeMemoText;
    }

    public void setScopeMemoText(String scopeMemoText) {
        this.scopeMemoText = scopeMemoText;
    }

    public boolean isScopeMemoChanged() {
        return scopeMemoChanged;
    }

    public void setScopeMemoChanged(boolean scopeMemoChanged) {
        this.scopeMemoChanged = scopeMemoChanged;
    }

    public List<RiFirstArticleTransact> getRiFaTrans() {
        return riFaTrans;
    }

    public void setRiFaTrans(List<RiFirstArticleTransact> riFaTrans) {
        this.riFaTrans = riFaTrans;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(getRiFirstArticle() == null) {
            message = addMessage(message, "\nFirst Article : ");
            message.append(getRiFirstArticle());
        }
        return message;
    }
}
