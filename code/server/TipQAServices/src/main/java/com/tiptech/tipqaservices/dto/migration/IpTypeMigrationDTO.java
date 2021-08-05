// LINT_TAG 597276573927258B11527111D15DC5BF7AF9B5AEEE92911BB45EC07A61C3501B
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
