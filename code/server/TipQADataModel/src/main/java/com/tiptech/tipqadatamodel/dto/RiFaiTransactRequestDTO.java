// LINT_TAG 7CFCED0402C36D5F97CFDE58C5EBE42AEEF1BF4B4A5D7D4F87B35CF0EF90C781

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class RiFaiTransactRequestDTO extends BaseDTO{
    private long riFirstArticleId;
    private long revision;
    private String businessUnit;

    public long getRiFirstArticleId() {
        return riFirstArticleId;
    }

    public void setRiFirstArticleId(long riFirstArticleId) {
        this.riFirstArticleId = riFirstArticleId;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
