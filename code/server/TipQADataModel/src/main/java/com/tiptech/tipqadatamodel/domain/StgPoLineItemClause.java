// LINT_TAG 3D6F11AAC7A7844D8AFAE5256EF7CF56C071533317D79D9E8F5A035F4D1AB595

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

    @Override
    public String toString() {
        return "StgPoLineItemClause{" +
                "poLineItemClauseId=" + poLineItemClauseId +
                ", poNumber='" + poNumber + '\'' +
                ", poLine=" + poLine +
                ", clauseCode='" + clauseCode + '\'' +
                ", clauseDesc='" + clauseDesc + '\'' +
                ", clauseMtsn=" + clauseMtsn +
                ", releaseNum=" + releaseNum +
                ", shipmentNum=" + shipmentNum +
                '}';
    }
}
