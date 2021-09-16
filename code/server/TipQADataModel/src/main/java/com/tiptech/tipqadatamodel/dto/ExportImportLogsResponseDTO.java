// LINT_TAG CA06D21E823227EC4453DCDDB9E858D07649C171C27808038FCA0D26117049C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GExportImportLog;

import java.util.List;

public class ExportImportLogsResponseDTO extends BaseDTO {
     
    private List<GExportImportLog> logs;
    private Long totalCount;

    public List<GExportImportLog> getLogs() {
        return logs;
    }

    public void setLogs(List<GExportImportLog> logs) {
        this.logs = logs;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
