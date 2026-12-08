using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// used to add the database context to the dependency injection container.
// The AddDbContext method registers the AppDbContext class as a service,
// allowing it to be injected into other classes that require access to the database.
// The options parameter is used to configure the database provider and connection string for the AppDbContext.
// In this case, we are using SQLite as the database provider
// and retrieving the connection string from the appsettings.json file
// using builder.Configuration.GetConnectionString("DefaultConnection").
builder.Services.AddDbContext<API.Data.AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// Configure the HTTP request pipeline.

app.MapControllers();

app.Run();
