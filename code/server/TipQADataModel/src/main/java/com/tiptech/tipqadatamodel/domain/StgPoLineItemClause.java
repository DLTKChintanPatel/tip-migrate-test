// LINT_TAG 762A754FCDF7BAD34FB26BC00619E1994A488ED0844C4BE6EA065C77FBB322F

package com.tiptech.tipqadatamodel.domain;


public class StgPoLineItemClause extends StgMasterBase {
    private long poLineItemClauseId;
    private String poNumber;
    private long poLine;
    private String clauseCode;
    private String clauseDesc;
    private Long clauseMtsn;
    private long releaseNum;
    private long shipmentNum;

    public long getPoLineItemClauseId() {
      return poLineItemClauseId;
    }

    public void setPoLineItemClauseId(long poLineItemClauseId) {
      this.poLineItemClauseId = poLineItemClauseId;
    }

    public String getPoNumber() {
        return poNumber;
      }

      public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
      }

      public long getPoLine() {
        return poLine;
      }

      public void setPoLine(long poLine) {
        this.poLine = poLine;
      }

      public String getClauseCode() {
        return clauseCode;
      }

      public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
      }

      public String getClauseDesc() {
        return clauseDesc;
      }

      public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
      }

      public Long getClauseMtsn() {
        return clauseMtsn;
      }

      public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
      }

      public long getReleaseNum() {
        return releaseNum;
      }

      public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
      }

      public long getShipmentNum() {
        return shipmentNum;
      }

      public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
      }
}
