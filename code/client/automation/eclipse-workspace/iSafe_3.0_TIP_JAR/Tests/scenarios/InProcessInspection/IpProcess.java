/***
 * [TQ-1271][WR-VI-35484-0090.01] The Application shall disable the 'In-Process Inspection' IP Process Menu Item if the IP Module Menu Item Access -Process > In-ProcessInspection Access Type is set to N
 */

package scenarios.InProcessInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class IpProcess extends ApplicationKeywords {
    BaseClass obj;

    public IpProcess(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1271][WR-VI-35484-0090.01] The Application shall disable the 'In-Process Inspection' IP Process Menu Item if the IP Module Menu Item Access -Process > In-ProcessInspection Access Type is set to N
     */
    public void wR_VI_35484_0090_01(){
        obj.driver = driver;

        if (obj.testFailure) {
            this.testFailure = true;
        }
    }
}
