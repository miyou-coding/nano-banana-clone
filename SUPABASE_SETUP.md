# Supabase GitHub 鐧诲綍璁剧疆鎸囧崡

## 1. 鍒涘缓 Supabase 椤圭洰

1. 璁块棶 [Supabase Dashboard](https://supabase.com/dashboard)
2. 鍒涘缓涓€涓柊椤圭洰鎴栭€夋嫨鐜版湁椤圭洰
3. 绛夊緟椤圭洰鍒濆鍖栧畬鎴?
## 2. 閰嶇疆 GitHub OAuth

### 鍦?GitHub 鍒涘缓 OAuth App

1. 璁块棶 [GitHub Developer Settings](https://github.com/settings/developers)
2. 鐐瑰嚮 "New OAuth App"
3. 濉啓浠ヤ笅淇℃伅锛?   - **Application name**: Nano Banana (鎴栦綘鐨勫簲鐢ㄥ悕绉?
   - **Homepage URL**: `http://localhost:3000` (寮€鍙戠幆澧?
   - **Authorization callback URL**: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
     - 灏?`YOUR_PROJECT_REF` 鏇挎崲涓轰綘鐨?Supabase 椤圭洰寮曠敤 ID
     - 鍙互鍦?Supabase Dashboard > Settings > API 涓壘鍒?4. 鐐瑰嚮 "Register application"
5. 澶嶅埗 **Client ID** 鍜岀敓鎴?**Client Secret**

### 鍦?Supabase 閰嶇疆 GitHub Provider

1. 鍦?Supabase Dashboard 涓紝杩涘叆 **Authentication > Providers**
2. 鎵惧埌 **GitHub** 骞剁偣鍑诲惎鐢?3. 濉叆鍒氭墠浠?GitHub 鑾峰彇鐨勶細
   - **Client ID**
   - **Client Secret**
4. 鐐瑰嚮 "Save"

## 3. 閰嶇疆鐜鍙橀噺

1. 鍦ㄩ」鐩牴鐩綍鍒涘缓 `.env.local` 鏂囦欢
2. 浠?Supabase Dashboard > Settings > API 鑾峰彇浠ヤ笅淇℃伅锛?   - **Project URL**
   - **anon public** key

3. 灏嗕互涓嬪唴瀹规坊鍔犲埌 `.env.local`锛?
```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. 閰嶇疆鍥炶皟 URL锛堢敓浜х幆澧冿級

褰撻儴缃插埌鐢熶骇鐜鏃讹紝闇€瑕佸湪 GitHub OAuth App 涓坊鍔犵敓浜х幆澧冪殑鍥炶皟 URL锛?
```
https://your-production-domain.com/api/auth/callback
```

鍚屾椂鍦?Supabase Dashboard > Authentication > URL Configuration 涓坊鍔狅細
- **Site URL**: `https://your-production-domain.com`
- **Redirect URLs**: `https://your-production-domain.com/**`

## 5. 閲嶅惎寮€鍙戞湇鍔″櫒

閰嶇疆瀹屾垚鍚庯紝閲嶅惎寮€鍙戞湇鍔″櫒锛?
```bash
npm run dev
```

## 6. 娴嬭瘯鐧诲綍

1. 璁块棶 `http://localhost:3000`
2. 鐐瑰嚮 "Sign In with GitHub" 鎸夐挳
3. 鎺堟潈搴旂敤璁块棶浣犵殑 GitHub 璐︽埛
4. 鎴愬姛鍚庝細閲嶅畾鍚戝洖搴旂敤锛屽苟鏄剧ず浣犵殑鐢ㄦ埛鍚?
## 鏁呴殰鎺掗櫎

### 閿欒锛歒our project's URL and Key are required

- 纭繚 `.env.local` 鏂囦欢瀛樺湪涓斿寘鍚纭殑鐜鍙橀噺
- 纭繚鐜鍙橀噺鍚嶇О姝ｇ‘锛堝繀椤讳互 `NEXT_PUBLIC_` 寮€澶达級
- 閲嶅惎寮€鍙戞湇鍔″櫒

### 鍥炶皟 URL 涓嶅尮閰?
- 纭繚 GitHub OAuth App 涓殑鍥炶皟 URL 涓?Supabase 椤圭洰鐨勫洖璋?URL 涓€鑷?- 鏍煎紡锛歚https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`

### 鐧诲綍鍚庢病鏈夐噸瀹氬悜

- 妫€鏌ユ祻瑙堝櫒鎺у埗鍙版槸鍚︽湁閿欒
- 纭繚 middleware 姝ｇ‘閰嶇疆
- 妫€鏌?Supabase Dashboard > Authentication > Users 涓槸鍚﹀垱寤轰簡鐢ㄦ埛

## 7. 恢复被暂停（Paused）的项目

如果登录跳转提示 “Project paused. Please visit the Supabase Dashboard to restore it.”，说明你的 Supabase 项目已被暂停。处理方式：

1. 打开 Supabase Dashboard，进入对应项目
2. 页面顶部会显示 “Project paused” 横幅，点击 “Restore project”/“Resume” 按钮
3. 如需绑定付款方式或升级套餐，按提示完成（免费计划项目长时间不活跃也可能被暂停）
4. 恢复后等待项目启动（数据库/认证服务就绪约需 1-3 分钟）
5. 重启本地开发服务，再次尝试登录

为避免再次被暂停：
- 在组织下添加支付方式；或将关键项目升级到付费计划
- 定期访问项目，避免长时间无请求

## 8. 故障快速自检（可选）

- 健康检查：在本地运行时，访问任意页面后查看 Network/Console 是否还有 “Project paused” 报错
- 若依然失败，确认 `.env.local` 的 `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY` 与当前项目匹配
- GitHub OAuth App 的回调 URL 已配置为 `https://<PROJECT_REF>.supabase.co/auth/v1/callback`
- Supabase > Authentication > URL Configuration 已设置你的站点 URL 与 Redirect URLs