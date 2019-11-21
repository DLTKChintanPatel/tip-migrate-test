package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1592 extends ApplicationKeywords {
    BaseClass obj;
    Nonconformance nonconformance;

    public SM_REQN_1592(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void sM_REQN_1592() {
        nonconformance = new Nonconformance(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonconformance.verifyButtonisEnabled("New");

        if (nonconformance.testFailure) {
            this.testFailure = true;
        }
    }
}