// LINT_TAG 53370BD760C0CB5FC1E65CB98553C37750E1496A61B49A1ED8368B16D380FBAA
package com.tiptech.tipqadatamodel.dto;
import java.util.List;

public class PersonnelToDeptNumResponseDTO extends BaseDTO{
    private List<String> deptNumList;

    public List<String> getDeptNumList() {
        return deptNumList;
    }

    public void setDeptNumList(List<String> deptNumList) {
        this.deptNumList = deptNumList;
    }
}
