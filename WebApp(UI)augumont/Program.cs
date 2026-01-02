var builder = WebApplication.CreateBuilder(args);

// Enable Razor Pages
builder.Services.AddRazorPages();

// Enable Session
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(30);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

var app = builder.Build();

// Error Handling
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

// Enable Session Middleware (IMPORTANT — only once)
app.UseSession();

app.UseAuthorization();

app.MapRazorPages();

app.Run();
