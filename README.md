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


### Use Playwright for UI Test 

ask """
restart the webserver. use the Dimensions: iPhone 12 Pro (390 x 844). 
go to the homepage, take a screenshot named homepage-001.png in the current folder. close the browser in the
end.
"""

ask """ 
restart the webserver. use the Dimensions: iPhone 12 Pro (390 x 844)
the current theme color is blue, change it to purple. go to the homepage, take a screenshot named
"homepage-purple.png" to verify your change until you implement it correctly.
close the browser in the end.
""" 
http://localhost:8080/

ask """
restart the webserver. use the Dimensions: iPhone 12 Pro (390 x 844)
sign up as a new user with random name, random email, password as '11111111A'. Then, go to Profile page and take a screenshot.
For each screenshot, use prefix naming 'user-'; store in the current project folder.
""" 

ask """
restart the webserver. use the Dimensions: iPhone 12 Pro (390 x 844)
sign up as a new user with random name, random email, password as '11111111A'. Then, go to Profile page and take a screenshot.
Then, create a new listing product to sell; use the src/assets/toy_bulldozer.png as the only image; use the product name "Toy BullDozer"; take a screenshot. Then, publish the product to sell.
For each screenshot, use prefix naming 'end-to-end-'; store in the current project folder.
close the browser in the end.
"""



# Prompt

ask """
Restart the web server. Set the viewport to iPhone 12 Pro dimensions (390 × 844).
Sign out the current user and sign up as a new user with a random name, random email, and the password "11111111A".
Go to the homepage and navigate to the "Toy Bear" listing page.
Send the default message to the seller, then click "See conversation" and send the message "Can you give me discount?"
Sign out the current user and sign in with email "user002@gmail.com" and password "11111111A".
Go to the conversation that was just created and reply with "Sure. Happy to find a good owner!"
Take a screenshot named "end-to-end-message-toybear.png" and save it to the current folder.
close the browser in the end.
"""

![End-to-end messaging between buyer and seller on the Toy Bear listing](e2e/end-to-end-message-toybear.png)


### Go to Sentry sites 

https://sentry.io/welcome/
https://github.com/getsentry/sentry-mcp

### Set up Sentry Server 

.mcp.json
===
...
  "sentry": {
    "type": "http",
    "url": "https://mcp.sentry.dev/mcp"
  }
...
===

claude --dangerously-skip-permissions
/mcp 

ask """
create a new sentry project by using the current code base. use the About. ts page to test the functionality
"""

> check out the Sentry Page (ex. [https://youremailaccount.sentry.io)
 > note: Either you need to fill in the DSN yourself, or Claude Code is smart enough to use `mcp__sentry__find_dsns` tool to find that DSN for you. 

ask """
restart the web server 
"""
> note: either the web server is started by the previous prompt, or you just ask Claude Code to restart no matter what 

> Go to 'About Marketplace' page > click those buttons created by Sentry MCP > Go back to Sentry project page and check


ask """
let's detect if the information of the product created in @CreateListingForm.tsx include any cursing words like 'fuck', 'murder', use Sentry.captureMessage to send those out
"""

ask """
restart the web server 
"""

> Go to Toy Marketplace page > Sign in > click 'I want to sell' > Create Listing > append "FUCK" to the Product Name field > Submit 

> check out the Sentry Page (ex. [https://youremailaccount.sentry.io)