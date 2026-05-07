function FindProxyForURL(url, host) {
    if (isPlainHostName(host) ||
        shExpMatch(host, "*.local") ||
        isInNet(dnsResolve(host), "10.0.0.0", "255.0.0.0") ||
        isInNet(dnsResolve(host), "172.16.0.0", "255.240.0.0") ||
        isInNet(dnsResolve(host), "192.168.0.0", "255.255.0.0") ||
        shExpMatch(host, "*.cn") ||
        shExpMatch(host, "*.com.cn") ||
        dnsDomainIs(host, "baidu.com") ||
        dnsDomainIs(host, "taobao.com")) {
        return "DIRECT";
    }
    
    // 走代理（Every Proxy 的地址）
    return "PROXY 192.168.31.8:8080; SOCKS5 192.168.31.8:1080; DIRECT";
}
