// LINT_TAG B842F01001B8559CB692AA7FAD0C73FFE681DD8AA3B249DADBED950A5DCBE9B9
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.IpType;

public class IpTypeMigrationDTO extends BaseUiLayoutMigrationDTO{
    private IpType ipType;
    private String commentsMtsnText;
    private String pageHeaderMtsnText;
    private String pageFooterMtsnText;

    public IpType getIpType() {
        return ipType;
    }

    public void setIpType(IpType ipType) {
        this.ipType = ipType;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }

    public String getPageHeaderMtsnText() {
        return pageHeaderMtsnText;
    }

    public void setPageHeaderMtsnText(String pageHeaderMtsnText) {
        this.pageHeaderMtsnText = pageHeaderMtsnText;
    }

    public String getPageFooterMtsnText() {
        return pageFooterMtsnText;
    }

    public void setPageFooterMtsnText(String pageFooterMtsnText) {
        this.pageFooterMtsnText = pageFooterMtsnText;
    }
}
