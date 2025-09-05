function FindProxyForURL(url, host) {
  if (
    isInNet(host, "198.19.6.0", "255.255.255.0") ||
    isInNet(host, "198.19.4.0", "255.255.255.0") ||
    isInNet(host, "198.19.10.0", "255.255.255.0") ||
    isInNet(host, "198.19.26.0", "255.255.255.0") ||
    isInNet(host, "198.19.0.128", "255.255.255.224") ||
    isInNet(host, "198.19.128.0", "255.255.254.0")
  )
    return "PROXY 198.19.0.20:8080";
  else return "DIRECT";
}
