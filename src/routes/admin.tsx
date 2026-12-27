import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin")({
  component: AdminDashboard,
});

interface Project {
  id: string;
  title: string;
  division: "GRA Energy" | "Geo Resources";
  description: string;
  location: string;
  image_url: string;
}

function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("");
  const [division, setDivision] = useState<"GRA Energy" | "Geo Resources">("GRA Energy");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState({
    email: "info@graenergy.org",
    phone: "+92 300 6952881",
    address: "Pakistan",
    facebook_url: "https://www.facebook.com/share/1LmWxgSEUC/",
    theme_primary: "#f97316",
    theme_secondary: "#0d9488",
  });
  const [settingsMsg, setSettingsMsg] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchProjects();
      fetchSettings();
    }
  }, [session]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  }

  async function fetchProjects() {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProjects(data);
  }

  async function fetchSettings() {
    const { data } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .single();
    if (data) setSettings(data);
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let image_url = "";
      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("Project-images")
          .upload(fileName, imageFile);
        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage
          .from("Project-images")
          .getPublicUrl(fileName);
        image_url = publicData.publicUrl;
      }

      const { error } = await supabase.from("projects").insert([
        { title, division, location, description, image_url },
      ]);
      if (error) throw error;

      setTitle("");
      setLocation("");
      setDescription("");
      setImageFile(null);
      fetchProjects();
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!confirm("Delete this project?")) return;
    await supabase.from("projects").delete().eq("id", id);
    fetchProjects();
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSettingsMsg("");
    const { error } = await supabase
      .from("site_settings")
      .update({ ...settings, updated_at: new Date().toISOString() })
      .eq("id", 1);
    setSettingsMsg(error ? error.message : "Settings saved!");
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-4 py-32">
        <h1 className="text-2xl font-extrabold">Admin Login</h1>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border px-4 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border px-4 py-2"
          />
          {authError && <p className="text-sm text-red-600">{authError}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 py-2 font-bold text-white"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-28 space-y-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">GRA Group Admin Dashboard</h1>
        <button
          onClick={() => supabase.auth.signOut()}
          className="rounded-lg border px-4 py-2 text-sm font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Add Project */}
      <section className="rounded-2xl border p-6">
        <h2 className="text-xl font-bold">Add New Project</h2>
        <form onSubmit={handleAddProject} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="rounded-lg border px-4 py-2"
          />
          <select
            value={division}
            onChange={(e) => setDivision(e.target.value as any)}
            className="rounded-lg border px-4 py-2"
          >
            <option value="GRA Energy">GRA Energy</option>
            <option value="Geo Resources">Geo Resources</option>
          </select>
          <input
            type="text"
            placeholder="Location (e.g. Okara, Punjab)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border px-4 py-2"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="rounded-lg border px-3 py-1.5"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="sm:col-span-2 rounded-lg border px-4 py-2"
            rows={3}
          />
          <button
            type="submit"
            disabled={saving}
            className="sm:col-span-2 rounded-lg bg-orange-500 py-2 font-bold text-white"
          >
            {saving ? "Saving..." : "Save Project"}
          </button>
        </form>
      </section>

      {/* Projects List */}
      <section className="rounded-2xl border p-6">
        <h2 className="text-xl font-bold">Projects ({projects.length})</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl border p-4">
              {p.image_url && (
                <img
                  src={p.image_url}
                  alt={p.title}
                  className="mb-3 h-40 w-full rounded-lg object-cover"
                />
              )}
              <p className="text-xs font-bold uppercase text-orange-500">{p.division}</p>
              <h3 className="font-bold">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.location}</p>
              <p className="mt-1 text-sm">{p.description}</p>
              <button
                onClick={() => handleDeleteProject(p.id)}
                className="mt-3 text-sm font-semibold text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Site Settings */}
      <section className="rounded-2xl border p-6">
        <h2 className="text-xl font-bold">Site Settings</h2>
        <form onSubmit={handleSaveSettings} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            type="email"
            placeholder="Email"
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            className="rounded-lg border px-4 py-2"
          />
          <input
            type="text"
            placeholder="Phone"
            value={settings.phone}
            onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
            className="rounded-lg border px-4 py-2"
          />
          <input
            type="text"
            placeholder="Address"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className="rounded-lg border px-4 py-2"
          />
          <input
            type="text"
            placeholder="Facebook URL"
            value={settings.facebook_url}
            onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
            className="rounded-lg border px-4 py-2"
          />
          <button
            type="submit"
            className="sm:col-span-2 rounded-lg bg-teal-600 py-2 font-bold text-white"
          >
            Save Settings
          </button>
          {settingsMsg && <p className="sm:col-span-2 text-sm text-green-600">{settingsMsg}</p>}
        </form>
      </section>
    </div>
  );
}
