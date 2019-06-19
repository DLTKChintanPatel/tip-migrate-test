// LINT_TAG 5A27295450D9258D4D12FF1127675127F8AB02592AD22B8145B16CD3A50D2101
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonIgnore;

public class SpcWecoSetupExt extends DomainBase {
    private long spcWecoSetupPk;
    private String weco9SuccInZoneC;
    @JsonIgnore
    private SpcWecoSetup spcWecoSetup;

    public long getSpcWecoSetupPk() {
        return spcWecoSetupPk;
    }

    public void setSpcWecoSetupPk(long spcWecoSetupPk) {
        this.spcWecoSetupPk = spcWecoSetupPk;
    }

    public String getWeco9SuccInZoneC() {
        return weco9SuccInZoneC;
    }

    public void setWeco9SuccInZoneC(String weco9SuccInZoneC) {
        this.weco9SuccInZoneC = weco9SuccInZoneC;
    }

    public SpcWecoSetup getSpcWecoSetup() {
        return spcWecoSetup;
    }

    public void setSpcWecoSetup(SpcWecoSetup spcWecoSetup) {
        this.spcWecoSetup = spcWecoSetup;
    }
    
}
