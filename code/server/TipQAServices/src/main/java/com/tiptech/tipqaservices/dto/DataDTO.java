// LINT_TAG C3BBF3F721038D8EE963ADC59A4C54D01570FB586CDFE1893F054036F9C04B73
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class DataDTO extends BaseRequestDTO{
    
    private byte[] data;

    public DataDTO(byte[] data) {
        this.data = data;
    }
    
    public void setData(byte[] data) {
        this.data = data;
    }
    
    public byte[] getData() {
        return data;
    }
}
