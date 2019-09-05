// LINT_TAG 73B485E9CDD725F8D5CEE184C4BF4798990C85401DC8BAA55EC9E8F2E53608D1
package com.tiptech.tipqadatamodel.dao;

import java.io.*;
import javax.activation.*;

public class BufferedDataSource implements DataSource {

    private byte[] _data;
    private java.lang.String _name;

    public BufferedDataSource(byte[] data, String name) {
        _data = data;
        _name = name;
    }

    public String getContentType() {
        return "application/octet-stream";
    }

    public InputStream getInputStream() throws IOException {
        return new ByteArrayInputStream(_data);
    }

    public String getName() {
        return _name;
    }

    /**
     * Returns an OutputStream from the DataSource
     *
     * @returns OutputStream Array of bytes converted into an OutputStream
     */
    public OutputStream getOutputStream() throws IOException {
        OutputStream out = new ByteArrayOutputStream();
        out.write(_data);
        return out;
    }
}
