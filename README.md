# Claude Code Toy Marketplace


# allow all permissions 
`claude --dangerously-skip-permissions`  

# initialize project 
`/init`

# start the server 

ask """
Check the @CLAUDE.md Install the dependencies and start the web server in the background.
"""

# 安裝 & 啟動 Docker 

[mac]
https://docs.docker.com/desktop/setup/install/mac-install/

> 點擊 Docker 啟動 

[windows]
https://docs.docker.com/desktop/setup/install/windows-install/

> (optional) restart laptop 
> (if asked) update WSL2 
> 點擊 Docker 啟動 

# 安裝 & 啟動 Supabase 

https://supabase.com/docs/guides/local-development/cli/getting-started?queryGroups=platform&platform=macos&queryGroups=access-method

[mac] 
brew install supabase/tap/supabase
supabase -v 
supabase start  
http://127.0.0.1:54323/project/default

[windows]
npm install supabase --save-dev 
npx supabase --version 
npx supabase start 
http://127.0.0.1:54323/project/default

